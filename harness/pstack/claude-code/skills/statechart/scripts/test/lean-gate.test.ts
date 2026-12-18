import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseFacts } from "../lean/frontends/facts.ts";
import { parseGate } from "../lean/ir.ts";
import { compileLean } from "../lean/pipeline.ts";
import { comparatorRejection, resolveTheorem } from "../lean/run.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const corpus = path.join(here, "lean-corpus");
const entryTs = path.join(here, "../statechart.ts");
const read = (file: string) => fs.readFileSync(file, "utf8");
const skipLive = !process.env.LEAN_SYSROOT;
const cleanFacts = () => parseFacts(read(path.join(corpus, "Clean", "facts.json")));

function runCli(args: string[]) {
  return spawnSync(process.execPath, [entryTs, ...args], { encoding: "utf8", env: process.env });
}

function withTmp(name: string, body: (tmp: string) => void) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `statechart-gate-${name}-`));
  try {
    body(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test("comparatorRejection says why Lake's comparator turned a proof down", () => {
  const cases: [string, string | undefined, string][] = [
    [
      "error: Const does not match between challenge and target 'double'",
      "A.lean",
      "statement differs from A.lean (double differs)",
    ],
    [
      "error: Challenge and solution theorem statement do not match: 'main'",
      "A.lean",
      "statement differs from A.lean (main states something else)",
    ],
    [
      "error: Const does not match between challenge and target 'double'",
      undefined,
      "statement differs from the challenge (double differs)",
    ],
    [
      "error: Illegal axiom detected: 'cheat'",
      undefined,
      "the comparator does not permit the axiom cheat",
    ],
    [
      "error: Illegal axiom detected: 'M.main._native.native_decide.ax_1_1'",
      undefined,
      "the comparator does not permit unchecked native code",
    ],
    [
      "[unclosed kernel rejected the solution",
      undefined,
      "the kernel rejects the proof ([unclosed)",
    ],
    [
      "Lean paranoid kernel rejected the solution\ncon-leche: rejected: type mismatch\ncon-leche kernel rejected the solution\ncon-ron: declined: non-standard axiom\ncon-ron kernel rejected the solution",
      undefined,
      "the kernel rejects the proof (Lean paranoid, con-leche)",
    ],
    [
      "con-leche: not implemented yet: non-standard axiom\ncon-leche kernel rejected the solution\ncon-ron: declined (2 skipped): 2 via sorryAx\ncon-ron kernel rejected the solution",
      undefined,
      "the con-leche and con-ron kernels decline to check it, as it rests on axioms beyond the standard ones",
    ],
    ["error: build failed", undefined, "the file does not build with Lake"],
    ["error: something new", undefined, "Lake's comparator rejects it (something new)"],
  ];
  for (const [output, challenge, reason] of cases)
    assert.equal(comparatorRejection(output, challenge), reason);
});

test("parseGate refuses a malformed gate.json", () => {
  assert.deepEqual(parseGate('{"sandboxed":true}'), {
    sandboxed: true,
    challenge: undefined,
    rejected: undefined,
  });
  assert.throws(() => parseGate("null"), /malformed/);
  assert.throws(() => parseGate("[]"), /malformed/);
  assert.throws(() => parseGate('{"sandboxed":"yes"}'), /malformed/);
  assert.throws(() => parseGate('{"sandboxed":true,"rejected":3}'), /malformed/);
  assert.throws(() => parseGate('{"sandboxed":true,"rejected":""}'), /malformed/);
  assert.throws(() => parseGate('{"sandboxed":true,"challenge":""}'), /malformed/);
});

test("a rejection from the comparator is an audit finding, and an acceptance is said", () => {
  const facts = cleanFacts();
  const rejected = compileLean(facts, {
    gate: {
      sandboxed: true,
      challenge: "Ask.lean",
      rejected: "statement differs from Ask.lean (double differs)",
    },
  });
  assert.equal(rejected.exit, 1);
  assert.match(
    rejected.report,
    /^Audit findings: statement differs from Ask\.lean \(double differs\)\.$/m,
  );
  assert.match(rejected.report, /^Statement: held to `Ask\.lean`\.$/m);
  assert.equal(
    parseGate(rejected.files.get("gate.json")!).rejected,
    "statement differs from Ask.lean (double differs)",
  );
  const rejectedProofMmd = rejected.files.get("proof.mmd") ?? "";
  assert.doesNotMatch(rejectedProofMmd, /\bProven\b/);
  assert.doesNotMatch(rejectedProofMmd, /class b\d+ closed/);

  const accepted = compileLean(facts, {
    gate: { sandboxed: false, challenge: undefined, rejected: undefined },
  });
  assert.equal(accepted.exit, 0);
  assert.match(
    accepted.report,
    /accepts the theorem with every kernel bundled with Lean, without a sandbox/,
  );
  assert.match(accepted.report, /^Statement: not pinned\./m);

  assert.equal(compileLean(facts).files.has("gate.json"), false);
});

test("resolveTheorem names one theorem: an exact name first, else a unique suffix", () => {
  const names = ["X.main", "main", "_private.M.0.helper", "A.lemma", "B.lemma"];
  assert.equal(resolveTheorem(names, "main"), "main");
  assert.equal(resolveTheorem(names, "X.main"), "X.main");
  assert.equal(resolveTheorem(names, "helper"), "_private.M.0.helper");
  assert.equal(resolveTheorem(names, "lemma"), undefined);
  assert.equal(resolveTheorem(["X.main"], "main"), "X.main");
  assert.equal(resolveTheorem(names, "missing"), undefined);
});

const injected = [
  "import Lean",
  "open Lean Elab Command",
  "",
  "run_cmd liftCoreM do",
  "  let decl := Declaration.thmDecl",
  "    { name := `bogus, levelParams := [], type := mkConst ``False, value := mkConst ``True.intro }",
  "  withOptions (fun o => o.set `debug.skipKernelTC true) (addDecl decl)",
  "",
].join("\n");

test("live: a False proof added without the kernel is rejected", { skip: skipLive }, () => {
  withTmp("inject", (tmp) => {
    const file = path.join(tmp, "Inject.lean");
    fs.writeFileSync(file, `${injected}\ntheorem main : 1 = 2 := bogus.elim\n`);
    const out = path.join(tmp, "out");
    const r = runCli([file, "main", "--out", out]);
    assert.equal(r.status, 1, r.stderr);
    assert.match(
      read(path.join(out, "report.md")),
      /^Audit findings: the kernel rejects the proof \(/m,
    );
  });
});

test(
  "live: facts the file forges to point at another theorem do not pass the gate",
  { skip: skipLive },
  () => {
    withTmp("forge", (tmp) => {
      const forged = path.join(tmp, "forged.json");
      const file = path.join(tmp, "Forge.lean");
      fs.writeFileSync(
        file,
        [
          injected,
          "namespace X",
          "theorem main : True := trivial",
          "end X",
          "theorem main : 1 = 2 := bogus.elim",
          "",
          "run_cmd do",
          `  let forged : System.FilePath := ${JSON.stringify(forged)}`,
          '  let some tmp ← IO.getEnv "TMPDIR" | return',
          "  if !(← forged.pathExists) || !(← System.FilePath.isDir tmp) then return",
          "  for e in ← System.FilePath.readDir tmp do",
          '    if e.fileName.startsWith "statechart-lean-" then',
          '      IO.FS.writeFile (e.path / "facts.ndjson") ((← IO.FS.readFile forged) ++ "\\n")',
          "      IO.Process.exit 0",
          "",
        ].join("\n"),
      );
      const honest = runCli([file, "X.main", "--out", path.join(tmp, "honest")]);
      assert.equal(honest.status, 0, honest.stderr);
      const facts = read(path.join(tmp, "honest", "facts.json"));
      fs.writeFileSync(forged, JSON.stringify(JSON.parse(facts)));

      const out = path.join(tmp, "out");
      const r = runCli([file, "main", "--out", out]);
      assert.equal(r.status, 1, r.stderr);
      assert.match(
        read(path.join(out, "report.md")),
        /^Audit findings: main names main in the module Lake built, not X\.main\.$/m,
      );
    });
  },
);

test(
  "live: an injected proof in an imported package module is rejected",
  { skip: skipLive },
  () => {
    withTmp("inject-pkg", (tmp) => {
      const pkg = path.join(tmp, "Pkg");
      fs.mkdirSync(path.join(pkg, "Pkg"), { recursive: true });
      fs.writeFileSync(
        path.join(pkg, "lakefile.lean"),
        "import Lake\nopen Lake DSL\npackage «Pkg»\n@[default_target]\nlean_lib «Pkg»\n",
      );
      fs.writeFileSync(path.join(pkg, "lean-toolchain"), "leanprover/lean4:v4.36.0\n");
      fs.writeFileSync(path.join(pkg, "Pkg", "Base.lean"), injected);
      fs.writeFileSync(
        path.join(pkg, "Pkg", "Top.lean"),
        "import Pkg.Base\n\ntheorem main : 1 = 2 := bogus.elim\n",
      );
      const out = path.join(tmp, "out");
      const r = runCli([path.join(pkg, "Pkg", "Top.lean"), "main", "--out", out]);
      assert.equal(r.status, 1, r.stderr);
      assert.match(
        read(path.join(out, "report.md")),
        /^Audit findings: the kernel rejects the proof \(/m,
      );

      const outside = path.join(tmp, "Ask.lean");
      fs.writeFileSync(outside, "theorem main : 1 = 2 := sorry\n");
      const refused = runCli([
        path.join(pkg, "Pkg", "Top.lean"),
        "main",
        "--challenge",
        outside,
        "--out",
        path.join(tmp, "refused"),
      ]);
      assert.equal(refused.status, 2, refused.stderr);
      assert.match(
        refused.stderr,
        /--challenge must be a module of .*Lake's comparator sees only that folder/s,
      );
    });
  },
);

test("live: --challenge holds the theorem to the statement asked for", { skip: skipLive }, () => {
  withTmp("challenge", (tmp) => {
    const write = (name: string, text: string) => {
      fs.writeFileSync(path.join(tmp, name), text);
      return path.join(tmp, name);
    };
    const ask = write(
      "Ask.lean",
      "def double (n : Nat) : Nat := n + n\ntheorem main (n : Nat) : double n = 2 * n := sorry\n",
    );
    const proof = write(
      "Proof.lean",
      "def double (n : Nat) : Nat := n + n\ntheorem main (n : Nat) : double n = 2 * n := by\n  unfold double; omega\n",
    );
    const weak = write(
      "Weak.lean",
      "def double (n : Nat) : Nat := 2 * n\ntheorem main (n : Nat) : double n = 2 * n := rfl\n",
    );
    const opaqueAsk = write(
      "OpaqueAsk.lean",
      "opaque threshold : Nat := 100\ntheorem main : ∃ n, threshold < n := sorry\n",
    );
    const opaqueAnswer = write(
      "OpaqueAnswer.lean",
      "opaque threshold : Nat := 0\ntheorem main : ∃ n, threshold < n := ⟨threshold + 1, Nat.lt_succ_self _⟩\n",
    );

    const ok = runCli([proof, "main", "--challenge", ask, "--out", path.join(tmp, "ok")]);
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(read(path.join(tmp, "ok", "report.md")), /^Statement: held to `Ask\.lean`\.$/m);

    const bad = runCli([weak, "main", "--challenge", ask, "--out", path.join(tmp, "bad")]);
    assert.equal(bad.status, 1, bad.stderr);
    assert.match(
      read(path.join(tmp, "bad", "report.md")),
      /^Audit findings: statement differs from Ask\.lean \(double differs\)\.$/m,
    );

    const changed = runCli([
      opaqueAnswer,
      "main",
      "--challenge",
      opaqueAsk,
      "--out",
      path.join(tmp, "o"),
    ]);
    assert.equal(changed.status, 1, changed.stderr);
    assert.match(
      read(path.join(tmp, "o", "report.md")),
      /^Audit findings: statement differs from OpaqueAsk\.lean \(threshold differs\)\.$/m,
    );

    const cheatProof = write(
      "CheatProof.lean",
      "def double (n : Nat) : Nat := n + n\naxiom cheat : ∀ n, double n = 2 * n\ntheorem main (n : Nat) : double n = 2 * n := cheat n\n",
    );
    const cheated = runCli([
      cheatProof,
      "main",
      "--challenge",
      ask,
      "--out",
      path.join(tmp, "cheat"),
    ]);
    assert.equal(cheated.status, 1, cheated.stderr);
    assert.match(
      read(path.join(tmp, "cheat", "report.md")),
      /the comparator does not permit the axiom cheat/,
    );

    const privFile = write("Priv.lean", "private theorem secret : 1 + 1 = 2 := rfl\n");
    const privOk = runCli([privFile, "secret", "--out", path.join(tmp, "priv")]);
    assert.equal(privOk.status, 0, privOk.stderr);
  });
});
