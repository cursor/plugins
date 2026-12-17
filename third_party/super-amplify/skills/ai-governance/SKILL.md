---
name: ai-governance
description: Run Super Amplify Governor preflight policy, PHI/secret, budget, model routing, spend ROI, audit evidence, and 3-pass release readiness checks, or upgrade a machine to local Governor activity hooks.
---

# Super Amplify AI Governance (Governor)

Use this skill before running risky changes, database migrations, deployments, external side effects, or when reviewing organization AI policies, spend, model routing, and compliance audit evidence in **Super Amplify Governor**.

## Core Governance Gates

1. **Check effective organization policies**:
   - Call `governance.policies.read({ resourceType, resourceName })` to verify which integrations, tools, and workflows are permitted or restricted.
2. **Run preflight before high-impact work**:
   - Call `governor.agent.preflight({ objective, outputText, surface })` to screen prompts/diffs for PHI/secrets, simulate context policy `ALLOW / HOLD / BLOCK` verdicts, check model policies, and verify budget headroom.
   - If Governor returns `HOLD` or `BLOCK`, stop and surface the policy rationale to the user before proceeding.
3. **Route tasks to governed models**:
   - Call `models.routing.recommend({ objective, router, depth })` (zero token spend) or `amplify.agent.task_router({ objective, taskType })` to combine optimal model routing with a 5-layer Curator ICM context packet.
4. **Verify release readiness before shipping**:
   - Call `amplify.agent.release_readiness({ objective, outputText, anchorText, appId, baseVersionId })` for a 3-pass check covering Curator standards, codebase version freshness, PHI/secret safety, and budget headroom.
5. **Inspect spend ROI & compliance audit evidence**:
   - Call `governor.agent.spend_advisor` for 30-day AI spend, ROI tiers, and routing/cache savings.
   - Call `governor.agent.audit_evidence` for metadata-only delivery traces, policy blocks/holds, and coverage gaps.

## Upgrading to Local Governor Activity Hooks (Optional)

Connecting via this remote plugin provides immediate **Curator AI Context** and **Governor policy/preflight/audit tools** on macOS, Linux, Windows, and web/cloud agents with zero local daemon.

If the user or organization also wants **automatic local session, tool-call, and token usage telemetry** in Governor for Claude Code, Codex, or Cursor on macOS/Linux:
1. Follow `https://superamplify.com/connect/skill.md` ("If there is no pairing code" section), passing `--ref super_amplify_agent_plugin` to the installer.
2. The user approves the computer once in Super Amplify; metadata-only hooks are installed in `~/.superamplify` with no prompt or code scraping by default.
3. To remove local hooks later, run the same installer with `--remove`.

## Confirmation & Audit Rules

- Never bypass signed confirmation tokens on write tools (`agent:write`).
- Never suppress or fabricate Governor policy results or readiness receipts.
- Never paste raw credentials, API keys, or secrets into tool arguments or chat.
