# pstack harness trees

These folders are generated from `pstack/skills`, `pstack/agents`, `pstack/docs/guide`, `pstack/docs/harness`, `pstack/README.md`, `pstack/LICENSE`, and `pstack/plugin.json`. Do not edit them by hand.

Cursor uses `pstack/` directly. Claude Code installs `claude-code/`, and GitHub Copilot installs `copilot/`. Each tree has only its own adapter from `pstack/docs/harness`, and the Copilot tree also has its agents in `com.github.copilot/agents/`. The trees leave out the rest of `pstack/`, such as `pstack/automations` and `pstack/assets`. A relative link to a pstack file that a tree leaves out points at that file on GitHub `main` instead.

The same command writes `.github/plugin/marketplace.json`, which copies `.claude-plugin/marketplace.json` with pstack pointing at `copilot/`. Copilot reads it first.

After editing those sources, run `node scripts/generate-pstack-harness-trees.mjs` from the repository root and commit the result.
