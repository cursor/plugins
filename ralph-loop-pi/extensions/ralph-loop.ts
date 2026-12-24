import * as fs from "fs";
import * as path from "path";

interface RalphState {
  iteration: number;
  maxIterations: number;
  completionPromise: string | null;
  prompt: string;
}

function getRalphPaths(baseDir: string = process.cwd()) {
  const piDir = path.join(baseDir, ".pi", "ralph");
  const cursorDir = path.join(baseDir, ".cursor", "ralph");

  if (fs.existsSync(path.join(piDir, "scratchpad.md"))) {
    return { dir: piDir, stateFile: path.join(piDir, "scratchpad.md"), doneFlag: path.join(piDir, "done") };
  }
  if (fs.existsSync(path.join(cursorDir, "scratchpad.md"))) {
    return { dir: cursorDir, stateFile: path.join(cursorDir, "scratchpad.md"), doneFlag: path.join(cursorDir, "done") };
  }
  return { dir: piDir, stateFile: path.join(piDir, "scratchpad.md"), doneFlag: path.join(piDir, "done") };
}

function parseStateFile(filePath: string): RalphState | null {
  if (!fs.existsSync(filePath)) return null;
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) return null;

    const frontmatter = match[1];
    const prompt = match[2].trim();

    const iterationMatch = frontmatter.match(/^iteration:\s*(\d+)/m);
    const maxIterMatch = frontmatter.match(/^max_iterations:\s*(\d+)/m);
    const promiseMatch = frontmatter.match(/^completion_promise:\s*("([^"]*)"|([^\r\n]+))/m);

    const iteration = iterationMatch ? parseInt(iterationMatch[1], 10) : 1;
    const maxIterations = maxIterMatch ? parseInt(maxIterMatch[1], 10) : 0;
    let completionPromise: string | null = null;

    if (promiseMatch) {
      const val = (promiseMatch[2] ?? promiseMatch[3] ?? "").trim();
      if (val && val !== "null") completionPromise = val;
    }

    return { iteration, maxIterations, completionPromise, prompt };
  } catch {
    return null;
  }
}

function writeStateFile(filePath: string, state: RalphState) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const content = `---
iteration: ${state.iteration}
max_iterations: ${state.maxIterations}
completion_promise: ${state.completionPromise ? `"${state.completionPromise}"` : "null"}
---

${state.prompt}
`;
  fs.writeFileSync(filePath, content, "utf-8");
}

export default function activate(pi: any) {
  // Register /ralph or /ralph-loop slash command in Pi
  if (typeof pi.registerCommand === "function") {
    pi.registerCommand({
      name: "ralph",
      description: "Start a Ralph Loop in Pi: /ralph <prompt> [--max <N>] [--promise <text>]",
      handler: async (args: string, ctx: any) => {
        let maxIterations = 20;
        let completionPromise: string | null = null;
        let prompt = args;

        const maxMatch = prompt.match(/--max(?:-iterations)?\s+(\d+)/);
        if (maxMatch) {
          maxIterations = parseInt(maxMatch[1], 10);
          prompt = prompt.replace(maxMatch[0], "").trim();
        }

        const promiseMatch = prompt.match(/--completion-promise\s+("([^"]*)"|(\S+))/);
        if (promiseMatch) {
          completionPromise = promiseMatch[2] ?? promiseMatch[3] ?? null;
          prompt = prompt.replace(promiseMatch[0], "").trim();
        }

        const { stateFile } = getRalphPaths();
        writeStateFile(stateFile, {
          iteration: 1,
          maxIterations,
          completionPromise,
          prompt,
        });

        const header = `[Ralph Loop started (max: ${maxIterations}, promise: ${completionPromise ?? "none"})]\n\n`;
        if (typeof ctx?.sendMessage === "function") {
          ctx.sendMessage(`${header}${prompt}`);
        }
      },
    });

    pi.registerCommand({
      name: "cancel-ralph",
      description: "Cancel active Ralph Loop in Pi",
      handler: async (_args: string, ctx: any) => {
        const { dir, stateFile } = getRalphPaths();
        if (fs.existsSync(stateFile)) {
          const state = parseStateFile(stateFile);
          fs.rmSync(dir, { recursive: true, force: true });
          const msg = `Cancelled Ralph loop (was at iteration ${state?.iteration ?? 1}).`;
          if (typeof ctx?.sendMessage === "function") ctx.sendMessage(msg);
          else console.log(msg);
        } else {
          if (typeof ctx?.sendMessage === "function") ctx.sendMessage("No active Ralph loop found.");
        }
      },
    });
  }

  // Hook into Pi agent lifecycle events
  const onTurnOrAgentEnd = async (event: any) => {
    const { dir, stateFile, doneFlag } = getRalphPaths();
    const state = parseStateFile(stateFile);
    if (!state) return;

    // Check if completion promise was fulfilled in assistant message
    const messageText = event?.message?.content ?? event?.text ?? event?.response ?? "";
    if (state.completionPromise && typeof messageText === "string") {
      const match = messageText.match(/<promise>([\s\S]*?)<\/promise>/);
      if (match && match[1].trim() === state.completionPromise.trim()) {
        fs.writeFileSync(doneFlag, "done", "utf-8");
        fs.rmSync(dir, { recursive: true, force: true });
        console.log(`[ralph] Completion promise fulfilled at iteration ${state.iteration}!`);
        return;
      }
    }

    if (fs.existsSync(doneFlag)) {
      fs.rmSync(dir, { recursive: true, force: true });
      return;
    }

    // Check max iterations
    if (state.maxIterations > 0 && state.iteration >= state.maxIterations) {
      console.log(`[ralph] Max iterations (${state.maxIterations}) reached. Stopping.`);
      fs.rmSync(dir, { recursive: true, force: true });
      return;
    }

    // Increment iteration and trigger next turn
    const nextIteration = state.iteration + 1;
    state.iteration = nextIteration;
    writeStateFile(stateFile, state);

    const promiseHint = state.completionPromise
      ? ` To complete: output <promise>${state.completionPromise}</promise> ONLY when genuinely true.`
      : "";
    const followup = `[Ralph loop iteration ${nextIteration}.${promiseHint}]\n\n${state.prompt}`;

    if (typeof pi.send === "function") {
      pi.send(followup);
    } else if (typeof event?.queueFollowup === "function") {
      event.queueFollowup(followup);
    }

    return { continue: true, followup };
  };

  if (typeof pi.on === "function") {
    pi.on("agent_end", onTurnOrAgentEnd);
    pi.on("turn_end", onTurnOrAgentEnd);
    pi.on("agent_before_settle", onTurnOrAgentEnd);
  }
}
