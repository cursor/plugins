# Super Amplify AI Context & Governance Plugin (v2.0.0)

Connect any AI coding agent or AI assistant to **Super Amplify Curator** (organization AI context, 5-layer ICM+ packets, Company Brain answers, standards, metrics, codebases, and coding skills) and **Super Amplify Governor** (organization policies, PHI/secret/budget preflight, model routing, spend ROI, audit evidence, and 3-pass release readiness).

- **Remote MCP (Streamable HTTP)**: `https://superamplify.com/api/agent/mcp`
- **Stripe-Style Activation Page**: `https://superamplify.com/connect/activate`
- **Public Plugin Catalog**: `https://superamplify.com/connect/plugins/catalog.json`

## Two Ways to Authenticate

1. **OAuth 2.1 + PKCE + DCR (Automatic)** — Supported natively by Claude Code, Claude Cowork, ChatGPT, Codex, Cursor, VS Code / GitHub Copilot, and Antigravity. Click **Connect**, sign in to Super Amplify (or via your company OIDC IdP), pick a least-privilege preset (nothing is pre-checked by default), and approve.
2. **Stripe-Style Activation Code (`sa_act_...`)** — Works in every coding agent, SSH/devcontainer, headless CLI, and non-DCR MCP client:
   - Open `https://superamplify.com/connect/activate?agent=<lab>`, sign in, select permissions/tools, and generate a single-use 10-minute `sa_act_...` activation code.
   - Paste the code into `superamplify.activate` inside your agent chat, or run:
     ```bash
     node ./bin/superamplify-plugin-mcp.mjs activate sa_act_YOUR_CODE --agent <lab>
     ```
   - The bridge exchanges the single-use code for a short-lived `sa_at_...` access token + rotating 30-day `sa_rt_...` refresh token stored owner-only (`~/.superamplify/plugin-auth/`, mode `0600`).

## Install Across AI Coding Agent Labs

| Lab | Install Command / Path |
| --- | --- |
| **Anthropic Claude Code** | `claude plugin marketplace add Super-Amplify/super-amplify-plugin` then `claude plugin install super-amplify@superamplify` (or `claude --plugin-dir ./integrations/super-amplify-agent`) |
| **OpenAI Codex** | `codex mcp add super-amplify --url https://superamplify.com/api/agent/mcp` + `npx skills add Super-Amplify/super-amplify-plugin` (or upload `integrations/dist/super-amplify-agent.zip`) |
| **Cursor** | Install via Cursor Marketplace (`super-amplify`) or `.cursor-plugin/plugin.json` + `npx skills add Super-Amplify/super-amplify-plugin --agent cursor` |
| **Google Antigravity** | `agy plugin install https://github.com/Super-Amplify/super-amplify-plugin/tree/main/plugins/super-amplify-antigravity` |
| **Google Gemini CLI** | `gemini extensions install https://github.com/Super-Amplify/super-amplify-plugin` |
| **GitHub Copilot / VS Code** | `copilot plugin install Super-Amplify/super-amplify-plugin` (Agent Plugins 1.0) |
| **Microsoft Copilot (M365 & Studio)** | `microsoft-copilot/declarativeAgent.json` + `ai-plugin.json` (Partner Center / Copilot Studio MCP) |
| **Cognition Devin** | Devin Customize -> MCPs -> HTTP `https://superamplify.com/api/agent/mcp` + `npx skills add Super-Amplify/super-amplify-plugin` |
| **xAI Grok / Grok Build / Grok Bot** | xAI Plugin Marketplace (`x.ai/bot/marketplace`) -> Streamable HTTP `https://superamplify.com/api/agent/mcp` |
| **Amazon Kiro** | Native Kiro Power (`kiro-power/POWER.md` + `kiro-power/mcp.json`) |
| **Cline & Roo Code** | Cline MCP Marketplace (`super-amplify`) / `npx skills add Super-Amplify/super-amplify-plugin --agent cline` |
| **Zed & JetBrains Junie** | Zed Context Server (`zed-extension/extension.toml`) / `.junie/mcp/mcp.json` |
| **Windsurf / OpenCode / Amp / Goose / Continue / Augment / Factory / Replit** | `npx skills add Super-Amplify/super-amplify-plugin` + Streamable HTTP MCP `https://superamplify.com/api/agent/mcp` |
| **OpenClaw (ClawHub)** | `openclaw plugins install clawhub:super-amplify` |
| **Claude Cowork & ChatGPT** | Add Custom OAuth Connector -> `https://superamplify.com/api/agent/mcp` |

## Bundled Components

- **Skills (`skills/`)**:
  - `setup` — Safe onboarding across OAuth 2.1, Stripe-style activation codes, and optional local Governor hooks.
  - `ai-context` — Full Curator AI Context, Company Brain, ICM+, standards, metrics, codebases, and Fix-Once playbook.
  - `ai-governance` — Full Governor policy, PHI/budget preflight, model routing, spend ROI, audit evidence, and 3-pass release readiness playbook.
  - `superpowers` — Super Amplify-adapted `obra/superpowers` software engineering workflow.
- **Rules (`rules/AGENTS.md`, `rules/super-amplify-governance.mdc`, `GEMINI.md`)**: Always-on context, governance, and credential hygiene discipline.
- **Read-Only Subagents (`agents/`)**: `context-advisor` and `governance-reviewer`.
- **Zero-Dependency Activation Bridge (`bin/superamplify-plugin-mcp.mjs`)**: Local stdio MCP bridge with `superamplify.activate`, `superamplify.connect_status`, `superamplify.disconnect`, and single-flight OAuth token refresh.

## Optional Local Governor Activity Hooks

The default marketplace bundle contains **zero shell hooks** so it passes vendor security reviews cleanly and runs on macOS, Linux, Windows, and web agents. Organizations that also want automatic local session, tool-call, and token telemetry can either:
- Run the 1-command local connector upgrade documented in `skills/setup/SKILL.md`, or
- Deploy the self-hosted **`plugins/super-amplify-enterprise-hooks`** variant containing fail-open passive hooks (`hooks/governor-hook.sh`) that forward to `~/.superamplify/bin/superamplify` only when enrolled.

## Build, Validate & Export (Maintainers)

```bash
npm run build:agent-plugins    # Exports clean public repo tree + 3 zip bundles
npm run verify:agent-plugins   # Strict per-lab schema, frontmatter & zero-secret checks
npm run test:agent-plugin-package
npm run sync:plugin-repo -- --target /path/to/super-amplify-plugin
```

Read the complete API and client guide at [`docs/AGENT_API.md`](../../docs/AGENT_API.md) and [`docs/AGENT_INTEGRATIONS.md`](../../docs/AGENT_INTEGRATIONS.md).
