# Team Builder Stack

## About me

<!-- team-builder-stack:begin about -->
I'm Danny Graziosi, an AI Deployment Manager at SpaceX Super Intelligence. I help large enterprises shape their AI deployment strategy, run enablement across the SpaceXSI product suite, and put agentic workflows into production.

Before SpaceXSI, I spent two years leading agentic workflow rollouts for Fortune 500 companies in financial services, healthcare, and consumer goods. The work spanned marketing, sales, finance, investment banking, portfolio management, and document processing.

Along the way I built a framework and a set of design principles for putting agents to work in any business process. Team Builder Stack packages both as a set of skills and a bot template, so you can build your own team of bots.

[Danny Graziosi on X](https://x.com/danny_graziosi)
<!-- team-builder-stack:end about -->

## How it works

Think of each bot as a new teammate. Your team has four kinds of bots:

- **Manager bots.** Take requests spanning bots, delegate them, follow up, and brief you. Most people start with their existing primary bot as manager.
- **Owner bots.** Each owns one unit of work (an account, project, or renewal book) and keeps its history.
- **Specialist bots.** Hold cross-unit know-how (such as product expertise or your operating model).
- **Team Builder.** Builds, checks, and coaches the other bots, asking before creating or saving any bot, skill, operating guide, routine, or team spec.

Talk to any bot directly. What runs freely inside the team and what waits for your yes follow [Human judgment](./skills/explain-how-it-works/references/principles.md#human-judgment).

## Seven steps to build your team

1. **Decide who owns what.** Give a bot to each unit carrying its own history, sized to your scope of work (a handful of strategic accounts each get a bot; 150 renewals share one renewal-book bot). Work without its own history becomes a skill.
2. **Connect your systems.** Give each bot access to the systems it needs (CRM, notes, calendar, docs). Bots check systems before asking you and read them fresh before each pass.
3. **Turn your workflows into skills.** Capture each repeated workflow as one five-step skill with a template and What good looks like. All bots share one skill library, so a fix reaches every bot.
4. **Check the work.** A fresh checker reviews output leaving the team, writing to a system of record, or proving completeness ([Verify work](./skills/verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)); everything else gets a script check or labeled self-review. Plan-first skills wait for your yes on a plan before building.
5. **Coordinate the team.** Finishing bots hand the next step directly to the owning bot (waking it whenever someone waits on it); scheduled runs hand off through the bot's own chat. Your manager delegates requests, unblocks stuck work, and briefs you on decisions.
6. **Scale the team.** Add bots one at a time as work grows; Team Builder recommends missing bots during the weekly review.
7. **Adapt every week.** Team Builder checks bots, gathers corrections, flags stale memory, and brings one decision list. Lasting fixes go into skills, not one-off patches.

## What's in the stack

<!-- team-builder-stack:begin counts -->
21 skills, one principles file with 10 principles, and a blank team spec.
<!-- team-builder-stack:end counts -->

### Team Builder

Install the plugin, then ask your primary bot to run [Set up Team Builder](./skills/set-up-team-builder/SKILL.md). It creates Team Builder, which writes your team spec and builds bots one at a time after your yes. Weekly routines: Knowledge cleanup, Weekly audit (on when a bot drafts outgoing messages, grading confirmed deliveries per [Run the weekly bot review](./skills/run-the-weekly-bot-review/SKILL.md#confirmed-deliveries)), and Weekly review prep.

### Design principles

All 10 principles live in [principles.md](./skills/explain-how-it-works/references/principles.md).

### Utility skills

Workflow skills call these shared steps instead of copying them:

- **[Plan the work](./skills/plan-the-work/SKILL.md).** Plans plan-first skills or asked plans before building, shown per [When a Page can't be made](./skills/explain-how-it-works/references/principles.md#when-a-page-cant-be-made), waiting for your yes.
- **[Delegate work](./skills/delegate-work/SKILL.md).** Splits work across fresh subagents or hands off to the owning bot (following Scheduled runs on routines).
- **[Verify work](./skills/verify-work/SKILL.md).** Checks output before saving or showing via fresh checker, script check, or labeled self-review.
- **[Triage work](./skills/triage-work/SKILL.md).** Sorts incoming streams to a skill, an owning bot, or you.
- **[Inform manager bot](./skills/inform-manager-bot/SKILL.md).** Updates tasks and notifies the manager bot on completions, chat changes, blocks, or manager-asked checks.
- **[Inform Team Builder](./skills/inform-team-builder/SKILL.md).** Sends Team Builder evidence when a skill, operating guide, routine, or rule should change.
- **[Run review panel](./skills/run-review-panel/SKILL.md) (optional).** Advisory panel of fresh reviewers and a separate judge for high-stakes drafts.

## Get started

Install the Team Builder Stack from Connect apps in Grok Bot (or your team's marketplace), or in Cursor with:

```text
/add-plugin team-builder-stack
```

Then ask your primary bot to run [Set up Team Builder](./skills/set-up-team-builder/SKILL.md). Most requests to Team Builder land in:

- **[Build my team](./skills/build-my-team/SKILL.md).** Writes your team spec and builds your first bot (running Check my bots first if you already have bots).
- **[Check my bots](./skills/check-my-bots/SKILL.md).** Compares your live bots against the team spec and principles and proposes fixes without changing anything before your yes.
- **[Coach my bots](./skills/coach-my-bots/SKILL.md).** Turns corrections, session reviews, or workflow changes into edits to a skill, operating guide, or team spec.

```text
/build-my-team I look after twelve accounts.
```

```text
/coach-my-bots we moved our notes from one tool to another. what needs to change?
```

Keep plugin skills in the installed plugin rather than copying them to your library so updates reach you automatically (or follow [Apply a plugin update](./skills/apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps) for synced library setups). Your own workflow skills and writing voice live in your library.

## Skills

<!-- team-builder-stack:begin readme-skills -->
| Skill | Type | Slug | Description |
| --- | --- | --- | --- |
| [Set up Team Builder](./skills/set-up-team-builder/SKILL.md) | workflow | `set-up-team-builder` | Use when asked to set up Team Builder; creates that bot from the plugin after a yes. |
| [Build my team](./skills/build-my-team/SKILL.md) | workflow | `build-my-team` | Use when starting a team or missing a team spec; writes the spec and first bot. |
| [Build a bot](./skills/build-a-bot/SKILL.md) | workflow | `build-a-bot` | Use when adding an owner, specialist, or manager bot; builds it from its type guide. |
| [Write a workflow skill](./skills/write-a-workflow-skill/SKILL.md) | workflow | `write-a-workflow-skill` | Use when turning a repeated workflow into a skill; writes a five-step skill from real examples. |
| [Coach my bots](./skills/coach-my-bots/SKILL.md) | workflow | `coach-my-bots` | Use when a bot got something wrong or work changed; updates the skill, guide, or spec. |
| [Check my bots](./skills/check-my-bots/SKILL.md) | workflow | `check-my-bots` | Use when checking bots or setup against the team spec; proposes fixes. |
| [Run the weekly bot review](./skills/run-the-weekly-bot-review/SKILL.md) | workflow | `run-the-weekly-bot-review` | Use when the weekly bot review is coming up or active; builds one decision list and applies yeses. |
| [Apply a plugin update](./skills/apply-a-plugin-update/SKILL.md) | workflow | `apply-a-plugin-update` | Use when the plugin version is newer than the team spec; applies only approved changes. |
| [Clean up knowledge](./skills/clean-up-knowledge/SKILL.md) | workflow | `clean-up-knowledge` | Use when bot knowledge may be stale or before weekly review; lists archive, repoint, or ask. |
| [Retire a bot](./skills/retire-a-bot/SKILL.md) | workflow | `retire-a-bot` | Use when a bot or group chat is replaced or ended; saves history and leaves deleting to you. |
| [Set my writing voice](./skills/set-my-writing-voice/SKILL.md) | workflow | `set-my-writing-voice` | Use when bots should sound like you; writes a Writing voice skill from your writing after a yes. |
| [Explain how it works](./skills/explain-how-it-works/SKILL.md) | workflow | `explain-how-it-works` | Use when asked why or how this stack works; answers from the principles. |
| [Shared rules](./skills/shared-rules/SKILL.md) | standard | `shared-rules` | Follow whenever any bot on the team starts a task; holds the shared rules for every bot. |
| [Team Builder operating guide](./skills/team-builder-operating-guide/SKILL.md) | standard | `team-builder-operating-guide` | Follow whenever Team Builder starts a task; defines its job, rules, and handoffs. |
| [Triage work](./skills/triage-work/SKILL.md) | utility | `triage-work` | Called by a skill when items arrive in a stream; sorts each to a skill, a bot, or you. |
| [Delegate work](./skills/delegate-work/SKILL.md) | utility | `delegate-work` | Called by a skill when work splits, runs long, or belongs to another bot; hands off or runs it. |
| [Verify work](./skills/verify-work/SKILL.md) | utility | `verify-work` | Called by Verify before saving or showing work; runs a fresh check, script check, or self-review. |
| [Plan the work](./skills/plan-the-work/SKILL.md) | utility | `plan-the-work` | Called by Do the work in a plan-first skill or on a plan ask; shows stages and stops for a yes. |
| [Inform manager bot](./skills/inform-manager-bot/SKILL.md) | utility | `inform-manager-bot` | Called by Hand off when a task ends, blocks, or changes in chat; updates tasks and notes it. |
| [Inform Team Builder](./skills/inform-team-builder/SKILL.md) | utility | `inform-team-builder` | Called by a bot when a skill, guide, routine, or rule should change; sends Team Builder evidence. |
| [Run review panel](./skills/run-review-panel/SKILL.md) | utility | `run-review-panel` | Called by a skill after Verify work on a high-stakes draft; reviewers advise and you pick edits. |
<!-- team-builder-stack:end readme-skills -->

### Three types of skill

Every skill states its type under its name (workflow, standard, or utility), and Team Builder names and describes every skill it writes for you per [Naming a skill](./skills/write-a-workflow-skill/references/workflow-skill.md#naming-a-skill).

## The team spec

[Build my team](./skills/build-my-team/SKILL.md) writes one team spec at `/workspace/team-builder-stack/team-spec.md`, starting from the [blank team spec](./skills/build-my-team/references/team-spec-template.md). It holds only what Grok Bot does not already keep (never passwords, keys, customer data, or unit facts). The [spec check](./skills/build-my-team/references/spec-check/README.md) checks the spec and library before changes are saved.

## Credits

The stack is modeled on pstack by Lauren Tan, which is also MIT licensed.

## License

MIT
