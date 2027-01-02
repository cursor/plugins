import { type ChildProcess, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseFacts } from "./frontends/facts.ts";
import {
  type Facts,
  type Gate,
  isSyntheticNativeAx,
  list,
  parseGate,
  shortName,
  STANDARD_AXIOMS,
  SUPPORTED_LEAN,
} from "./ir.ts";
import {
  assertSupportedLean,
  miseLeanTool,
  parseLeanToolchain,
  platformKeyOf,
} from "./toolchain.ts";

type SpawnResult = {
  status: number | null;
  signal: NodeJS.Signals | null;
  stdout: string;
  stderr: string;
  error: Error | undefined;
};

type RunChildInput = {
  file: string;
  args: string[];
  cwd: string;
  env: NodeJS.ProcessEnv;
  signal: AbortSignal | undefined;
};

function runChild(input: RunChildInput): Promise<SpawnResult> {
  return new Promise<SpawnResult>((resolve) => {
    if (input.signal?.aborted) {
      resolve({
        status: null,
        signal: "SIGTERM",
        stdout: "",
        stderr: "",
        error: new Error("aborted"),
      });
      return;
    }
    let child: ChildProcess;
    try {
      child = spawn(input.file, input.args, {
        cwd: input.cwd,
        env: input.env,
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
      });
    } catch (error) {
      resolve({
        status: null,
        signal: null,
        stdout: "",
        stderr: "",
        error: error instanceof Error ? error : new Error(String(error)),
      });
      return;
    }

    const stdoutChunks: string[] = [];
    const stderrChunks: string[] = [];
    child.stdout?.setEncoding("utf8");
    child.stderr?.setEncoding("utf8");
    child.stdout?.on("data", (chunk: string) => stdoutChunks.push(chunk));
    child.stderr?.on("data", (chunk: string) => stderrChunks.push(chunk));

    let error: Error | undefined;
    let settled = false;

    const onAbort = () => {
      try {
        child.kill("SIGKILL");
      } catch {}
    };
    input.signal?.addEventListener("abort", onAbort, { once: true });

    const finish = (status: number | null, signal: NodeJS.Signals | null) => {
      if (settled) return;
      settled = true;
      input.signal?.removeEventListener("abort", onAbort);
      resolve({
        status,
        signal,
        stdout: stdoutChunks.join(""),
        stderr: stderrChunks.join(""),
        error,
      });
    };

    child.on("error", (err) => {
      error = err;
      if (child.pid === undefined) finish(null, null);
    });
    child.on("close", (code, sig) => finish(code, sig));
  });
}

type PackageRoot = {
  dir: string;
  hasLakefile: boolean;
  toolchainFile: string | undefined;
};

export function findPackageRoot(leanFile: string): PackageRoot {
  const start = path.dirname(path.resolve(leanFile));
  let cur = start;
  let toolchainFile: string | undefined;
  for (;;) {
    const tc = path.join(cur, "lean-toolchain");
    if (!toolchainFile && fs.existsSync(tc)) toolchainFile = tc;
    if (
      fs.existsSync(path.join(cur, "lakefile.lean")) ||
      fs.existsSync(path.join(cur, "lakefile.toml"))
    ) {
      return { dir: cur, hasLakefile: true, toolchainFile };
    }
    const parent = path.dirname(cur);
    if (parent === cur) return { dir: start, hasLakefile: false, toolchainFile };
    cur = parent;
  }
}

type Toolchain = {
  lean: string;
  lake: string;
  env: NodeJS.ProcessEnv;
};

function binName(name: string): string {
  return process.platform === "win32" ? `${name}.exe` : name;
}

function withBinDir(binDir: string, baseEnv: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const sep = process.platform === "win32" ? ";" : ":";
  const prev = baseEnv.PATH ?? "";
  return { ...baseEnv, PATH: prev ? `${binDir}${sep}${prev}` : binDir };
}

function parseLeanVersionOutput(text: string): string | undefined {
  const m = text.match(/version\s+(\d+\.\d+\.\d+(?:-[A-Za-z0-9._-]+)?)/);
  return m ? `v${m[1]}` : undefined;
}

async function verifyLeanVersion(input: {
  lean: string;
  env: NodeJS.ProcessEnv;
  cwd: string;
  wanted: string;
  source: string;
  signal: AbortSignal | undefined;
}): Promise<void> {
  const probe = await runChild({
    file: input.lean,
    args: ["--version"],
    cwd: input.cwd,
    env: input.env,
    signal: input.signal,
  });
  if (probe.status !== 0 || probe.error) {
    throw new Error(
      `${input.source} failed \`lean --version\`: ${probe.stderr.trim() || probe.error?.message || `exit ${probe.status}`}`,
    );
  }
  const found = parseLeanVersionOutput(probe.stdout);
  if (found !== input.wanted) {
    throw new Error(
      `${input.source} is Lean ${found ?? "unknown"}, but statechart requires ${input.wanted}.`,
    );
  }
}

async function resolveToolchain(input: {
  pkgDir: string;
  pinnedVersion: string | undefined;
  signal: AbortSignal | undefined;
}): Promise<Toolchain> {
  const wanted = input.pinnedVersion ? assertSupportedLean(input.pinnedVersion) : SUPPORTED_LEAN;
  const sysroot = process.env.LEAN_SYSROOT;
  if (sysroot) {
    const binDir = path.join(sysroot, "bin");
    const lean = path.join(binDir, binName("lean"));
    const lake = path.join(binDir, binName("lake"));
    if (!fs.existsSync(lean) || !fs.existsSync(lake)) {
      throw new Error(`LEAN_SYSROOT=${sysroot} is missing bin/lean or bin/lake.`);
    }
    const env = withBinDir(binDir, process.env);
    await verifyLeanVersion({
      lean,
      env,
      cwd: input.pkgDir,
      wanted,
      source: `LEAN_SYSROOT=${sysroot}`,
      signal: input.signal,
    });
    return { lean, lake, env };
  }

  const probe = await runChild({
    file: "lean",
    args: ["--version"],
    cwd: input.pkgDir,
    env: process.env,
    signal: input.signal,
  });
  if (probe.status === 0 && !probe.error) {
    const found = parseLeanVersionOutput(probe.stdout);
    if (found !== wanted) {
      throw new Error(
        `Lean on PATH is ${found ?? "unknown"}, but statechart requires ${wanted}. Set LEAN_SYSROOT to a ${wanted} toolchain.`,
      );
    }
    const lakeProbe = await runChild({
      file: "lake",
      args: ["--version"],
      cwd: input.pkgDir,
      env: process.env,
      signal: input.signal,
    });
    if (lakeProbe.status === 0 && !lakeProbe.error) {
      return { lean: "lean", lake: "lake", env: process.env };
    }
  }

  const platform = platformKeyOf({ platform: process.platform, arch: process.arch });
  const toolSpec = platform ? miseLeanTool({ version: wanted, platform }) : undefined;
  if (toolSpec) {
    const miseEnv = { ...process.env, MISE_CEILING_PATHS: input.pkgDir };
    let where = await runChild({
      file: "mise",
      args: ["where", toolSpec],
      cwd: input.pkgDir,
      env: miseEnv,
      signal: input.signal,
    });
    if (where.status !== 0 && !where.error) {
      const installed = await runChild({
        file: "mise",
        args: ["install", toolSpec],
        cwd: input.pkgDir,
        env: miseEnv,
        signal: input.signal,
      });
      if (installed.status === 0) {
        where = await runChild({
          file: "mise",
          args: ["where", toolSpec],
          cwd: input.pkgDir,
          env: miseEnv,
          signal: input.signal,
        });
      }
    }
    if (where.status === 0 && !where.error) {
      const root = where.stdout.trim();
      const candidates = [
        path.join(root, "bin"),
        ...fs
          .readdirSync(root, { withFileTypes: true })
          .filter((e) => e.isDirectory())
          .map((e) => path.join(root, e.name, "bin")),
      ];
      for (const binDir of candidates) {
        const lean = path.join(binDir, binName("lean"));
        const lake = path.join(binDir, binName("lake"));
        if (fs.existsSync(lean) && fs.existsSync(lake)) {
          const env = withBinDir(binDir, process.env);
          await verifyLeanVersion({
            lean,
            env,
            cwd: input.pkgDir,
            wanted,
            source: `mise toolchain ${toolSpec}`,
            signal: input.signal,
          });
          return { lean, lake, env };
        }
      }
    }
  }

  throw new Error(
    [
      `Cannot find Lean ${wanted}.`,
      "Install elan (https://github.com/leanprover/elan) or set LEAN_SYSROOT.",
    ].join("\n"),
  );
}

function bareSetup(filePath: string): string {
  const stem = path.basename(filePath, path.extname(filePath));
  return JSON.stringify({
    name: stem,
    isModule: false,
    importArts: {},
    dynlibs: [],
    plugins: [],
    options: {},
  });
}

type Prepared = {
  pkgDir: string;
  hasLakefile: boolean;
  relFile: string;
  toolchain: Toolchain;
  setupJson: string;
};

const userName = (name: string) => name.replace(/^_private\.(?:[^.]+\.)+\d+\./, "");

export function resolveTheorem(names: readonly string[], query: string): string | undefined {
  const exact = names.filter((name) => name === query || userName(name) === query);
  const hits = exact.length > 0 ? exact : names.filter((n) => userName(n).endsWith(`.${query}`));
  return hits.length === 1 ? hits[0] : undefined;
}

async function setupLakeFile(input: {
  pkgDir: string;
  absFile: string;
  toolchain: Toolchain;
  signal: AbortSignal | undefined;
}): Promise<string> {
  const rel = path.relative(input.pkgDir, input.absFile);
  const setupRes = await runChild({
    file: input.toolchain.lake,
    args: ["setup-file", rel],
    cwd: input.pkgDir,
    env: input.toolchain.env,
    signal: input.signal,
  });
  if (setupRes.status !== 0) {
    const detail = setupRes.stderr.trim() || setupRes.stdout.trim() || setupRes.error?.message;
    throw new Error(`lake setup-file failed for ${rel} (exit ${setupRes.status}):\n${detail}`);
  }
  return setupRes.stdout.trim();
}

async function prepare(file: string, signal: AbortSignal | undefined): Promise<Prepared> {
  const absFile = path.resolve(file);
  if (!fs.existsSync(absFile)) throw new Error(`Cannot find Lean file ${file}.`);

  const pkg = findPackageRoot(absFile);
  const pinnedVersion = pkg.toolchainFile
    ? parseLeanToolchain(fs.readFileSync(pkg.toolchainFile, "utf8"))
    : undefined;
  if (pinnedVersion) assertSupportedLean(pinnedVersion);

  const toolchain = await resolveToolchain({ pkgDir: pkg.dir, pinnedVersion, signal });

  const setupJson = pkg.hasLakefile
    ? await setupLakeFile({ pkgDir: pkg.dir, absFile, toolchain, signal })
    : bareSetup(absFile);
  const relFile = path.relative(pkg.dir, absFile) || path.basename(absFile);
  return { pkgDir: pkg.dir, hasLakefile: pkg.hasLakefile, relFile, toolchain, setupJson };
}

export async function extractFactsBatch(input: {
  file: string;
  theorems: readonly string[];
  signal?: AbortSignal;
}): Promise<Facts[]> {
  if (input.theorems.length === 0) return [];
  return extractPrepared(await prepare(input.file, input.signal), input.theorems, input.signal);
}

async function extractPrepared(
  prepared: Prepared,
  theorems: readonly string[],
  signal: AbortSignal | undefined,
): Promise<Facts[]> {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "statechart-lean-"));
  try {
    const setupPath = path.join(tmpDir, "setup.json");
    const outPath = path.join(tmpDir, "facts.ndjson");
    fs.writeFileSync(setupPath, prepared.setupJson, "utf8");
    const extractor = path.join(import.meta.dirname, "Extract.lean");
    const { relFile } = prepared;
    const res = await runChild({
      file: prepared.toolchain.lean,
      args: ["--run", extractor, setupPath, outPath, relFile, ...theorems],
      cwd: prepared.pkgDir,
      env: prepared.toolchain.env,
      signal,
    });
    if (res.status !== 0) {
      const detail = res.stderr.trim() || res.stdout.trim() || res.error?.message;
      throw new Error(detail || `Extract.lean failed with exit ${res.status}.`);
    }
    const rawOut = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : "";
    const lines = rawOut
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    if (lines.length !== theorems.length) {
      throw new Error(
        `Extract.lean returned ${lines.length} results for ${theorems.length} theorems in ${relFile}.`,
      );
    }
    return lines.map(parseFacts);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

const moduleOf = (setupJson: string): string => (JSON.parse(setupJson) as { name: string }).name;

async function comparatorProject(
  prepared: Prepared,
  file: string,
  challenge: { module?: string; file?: string },
  scratch: string,
  signal: AbortSignal | undefined,
): Promise<{ dir: string; solution: string; challenge: string }> {
  const solution = moduleOf(prepared.setupJson);
  if (prepared.hasLakefile)
    return { dir: prepared.pkgDir, solution, challenge: challenge.module ?? solution };
  const dir = path.join(scratch, "project");
  fs.mkdirSync(dir);
  const libs = [solution];
  fs.copyFileSync(path.resolve(file), path.join(dir, `${solution}.lean`));
  if (challenge.file) {
    libs.push("StatechartChallenge");
    fs.copyFileSync(path.resolve(challenge.file), path.join(dir, "StatechartChallenge.lean"));
  }
  fs.writeFileSync(path.join(dir, "lean-toolchain"), `leanprover/lean4:${SUPPORTED_LEAN}\n`);
  fs.writeFileSync(
    path.join(dir, "lakefile.lean"),
    `import Lake\nopen Lake DSL\npackage «statechart_proof»\n${libs.map((l) => `lean_lib «${l}»\n`).join("")}`,
  );
  const updated = await runChild({
    file: prepared.toolchain.lake,
    args: ["update"],
    cwd: dir,
    env: prepared.toolchain.env,
    signal,
  });
  if (updated.status !== 0)
    throw new Error(`lake update failed in a scratch package: ${updated.stderr.trim()}`);
  return { dir, solution, challenge: libs.at(-1)! };
}

export function comparatorRejection(output: string, challenge = "the challenge"): string {
  const differs = /Const does not match between challenge and target '(.+?)'/.exec(output);
  if (differs) return `statement differs from ${challenge} (${differs[1]} differs)`;
  const restated = /theorem statement do not match: '(.+?)'/.exec(output);
  if (restated) return `statement differs from ${challenge} (${restated[1]} states something else)`;
  const axiom = /Illegal axiom detected: '(.+?)'/.exec(output);
  if (axiom)
    return isSyntheticNativeAx(axiom[1])
      ? "the comparator does not permit unchecked native code"
      : `the comparator does not permit the axiom ${axiom[1]}`;
  const kernels = [...new Set(output.match(/^.+?(?= kernel rejected the solution$)/gm) ?? [])];
  const declined = new Set(output.match(/^.+?(?=: (?:declined|not implemented yet)\b)/gm) ?? []);
  const rejecting = kernels.filter((k) => !declined.has(k));
  if (rejecting.length > 0) return `the kernel rejects the proof (${rejecting.join(", ")})`;
  if (/build failed/.test(output)) return "the file does not build with Lake";
  if (kernels.length > 0)
    return `the ${list(kernels)} kernels decline to check it, as it rests on axioms beyond the standard ones`;
  return `Lake's comparator rejects it (${/^error: (.+)$/m.exec(output)?.[1] ?? "no reason given"})`;
}

async function challengeModule(
  prepared: Prepared,
  file: string,
  challenge: string,
  signal: AbortSignal | undefined,
): Promise<string | undefined> {
  const abs = path.resolve(challenge);
  if (!fs.existsSync(abs)) throw new Error(`Cannot find the challenge file ${challenge}.`);
  const pkg = findPackageRoot(abs);
  if (!prepared.hasLakefile) {
    if (pkg.hasLakefile)
      throw new Error(`--challenge must also be a file with no package when ${file} has none.`);
    if (pkg.toolchainFile)
      assertSupportedLean(parseLeanToolchain(fs.readFileSync(pkg.toolchainFile, "utf8")));
    return undefined;
  }
  if (!pkg.hasLakefile || fs.realpathSync(pkg.dir) !== fs.realpathSync(prepared.pkgDir))
    throw new Error(
      `--challenge must be a module of ${file}'s package, at ${prepared.pkgDir}; Lake's comparator sees only that folder.`,
    );
  const setup = await setupLakeFile({
    pkgDir: prepared.pkgDir,
    absFile: abs,
    toolchain: prepared.toolchain,
    signal,
  });
  return moduleOf(setup);
}

export async function auditLean(input: {
  file: string;
  theorem: string;
  challenge?: string;
  signal?: AbortSignal;
}): Promise<{ facts: Facts; gate: Gate | undefined }> {
  const { signal } = input;
  const replay = process.env.STATECHART_LEAN_REPLAY;
  if (replay || process.env.STATECHART_LEAN_EXTRACT_CMD) {
    const saved = replay ? path.join(replay, "gate.json") : "";
    const gate = fs.existsSync(saved) ? parseGate(fs.readFileSync(saved, "utf8")) : undefined;
    return { facts: await extractFacts(input), gate };
  }

  const prepared = await prepare(input.file, signal);
  const challenge = input.challenge
    ? {
        file: input.challenge,
        module: await challengeModule(prepared, input.file, input.challenge, signal),
      }
    : {};
  const [facts] = await extractPrepared(prepared, [input.theorem], signal);
  const challengeName = input.challenge ? path.basename(input.challenge) : undefined;
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "statechart-gate-"));
  try {
    const project = await comparatorProject(prepared, input.file, challenge, scratch, signal);
    const run = (file: string, args: string[], cwd = project.dir) =>
      runChild({ file, args, cwd, env: prepared.toolchain.env, signal });
    const config = path.join(scratch, "comparator.json");
    fs.writeFileSync(
      config,
      JSON.stringify({
        challenge_module: project.challenge,
        solution_module: project.solution,
        theorem_names: [facts.target],
        permitted_axioms: [...STANDARD_AXIOMS],
      }),
    );
    const sandboxed =
      process.platform === "linux" &&
      (await run(process.env.COMPARATOR_BWRAP || "bwrap", ["--version"])).status === 0;
    const res = await run(prepared.toolchain.lake, [
      "comparator",
      `--config=${config}`,
      "--paranoid",
      ...(sandboxed ? [] : ["--inadvisably-no-sandbox"]),
    ]);
    const output = `${res.stdout}\n${res.stderr}`;
    const sandboxFailed = sandboxed && !output.includes("Building ") && /^bwrap:/m.test(output);
    if ((res.status !== 0 && res.status !== 1) || sandboxFailed)
      throw new Error(
        `lake comparator could not check ${prepared.relFile} (exit ${res.status}):\n${output.trim() || res.error?.message}`,
      );
    if (res.status === 1) {
      const rejected = comparatorRejection(output, challengeName);
      return { facts, gate: { sandboxed, challenge: challengeName, rejected } };
    }
    const names = await run(prepared.toolchain.lake, [
      "env",
      "lean",
      "--run",
      path.join(import.meta.dirname, "Names.lean"),
      project.solution,
    ]);
    if (names.status !== 0)
      throw new Error(`Names.lean could not read ${project.solution}:\n${names.stderr.trim()}`);
    const named = resolveTheorem(names.stdout.split(/\r?\n/).filter(Boolean), input.theorem);
    const rejected =
      named === facts.target
        ? undefined
        : named === undefined
          ? `the module Lake built has no one theorem named ${input.theorem}`
          : `${input.theorem} names ${named} in the module Lake built, not ${facts.target}`;
    return { facts, gate: { sandboxed, challenge: challengeName, rejected } };
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

export async function extractFacts(input: {
  file: string;
  theorem: string;
  signal?: AbortSignal;
}): Promise<Facts> {
  const replay = process.env.STATECHART_LEAN_REPLAY;
  if (replay) {
    const replayFile =
      fs.existsSync(replay) && fs.statSync(replay).isDirectory()
        ? path.join(replay, "facts.json")
        : replay;
    const facts = parseFacts(fs.readFileSync(replayFile, "utf8"));
    const targetMatches =
      facts.target === input.theorem ||
      facts.target.endsWith(`.${input.theorem}`) ||
      shortName(facts.target) === shortName(input.theorem);
    const fileMatches = path.basename(facts.file) === path.basename(input.file);
    if (!targetMatches || !fileMatches) {
      throw new Error(
        `STATECHART_LEAN_REPLAY facts (${facts.file} ${facts.target}) do not match requested ${path.basename(input.file)} ${input.theorem}.`,
      );
    }
    return facts;
  }

  const absFile = path.resolve(input.file);
  if (!fs.existsSync(absFile)) throw new Error(`Cannot find Lean file ${input.file}.`);

  const pkg = findPackageRoot(absFile);
  const pinnedVersion = pkg.toolchainFile
    ? parseLeanToolchain(fs.readFileSync(pkg.toolchainFile, "utf8"))
    : undefined;
  if (pinnedVersion) assertSupportedLean(pinnedVersion);

  const customCmd = process.env.STATECHART_LEAN_EXTRACT_CMD;
  if (customCmd) {
    const res = await runChild({
      file: process.execPath,
      args: [customCmd, absFile, input.theorem],
      cwd: pkg.dir,
      env: process.env,
      signal: input.signal,
    });
    if (res.status !== 0) {
      throw new Error(res.stderr.trim() || `Extractor exited ${res.status}.`);
    }
    return parseFacts(res.stdout);
  }

  const [facts] = await extractFactsBatch({
    file: absFile,
    theorems: [input.theorem],
    signal: input.signal,
  });
  return facts;
}
