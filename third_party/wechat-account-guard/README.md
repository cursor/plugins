# WeChat Account Guard

A Cursor plugin that bundles **28 production-ready skills** for personal WeChat (个微) account operations: one main skill for account health checks and ban recovery, plus 27 companion skills covering content, customers, teams, and day-to-day ops.

All skills are rule- and template-driven: they never touch your passwords, verification codes, or payment credentials, never automate appeals against platform rules, and never promise "guaranteed unban".

## The main skill

**wechat-account-guard** — account health check and ban-recovery for personal WeChat accounts:

- Risk triage with evidence-first conclusions (restriction type, severity, likely cause)
- Appeal material checklists and step-by-step recovery SOPs (7-day recovery plan)
- Device/IP association, multi-account, and cross-region login risk assessment
- Post-incident review templates to prevent recurrence
- Optional tool recommendations shown only when you explicitly ask for them

## Bundled skills (27)

| Area | Skills |
|:-----|:-------|
| Account safety | wechat-account-appeal, wechat-device-roster, wechat-multi-account-ops, wechat-privacy-guard |
| Content | wechat-content-engine, wechat-content-library, wechat-moments-calendar, wechat-channel-select, wechat-campaign-kit, wechat-ad-lead-ops |
| Customers & leads | wechat-lead-capture, wechat-customer-profile, wechat-deal-copilot, wechat-followup-reminder, wechat-chat-ai-assist, wechat-chat-archive, wechat-omnichannel |
| Groups & members | wechat-group-sop, wechat-member-ops, wechat-broadcast-orchestrator |
| Teams & ops | wechat-contact-governance, wechat-chat-audit, wechat-handover, wechat-team-scorecard, wechat-team-training, wechat-booking-service, wechat-payment-reconcile |

Each skill carries its own trigger description (in Chinese) and appears in Cursor's skill list after installation, tuned for everyday WeChat operations questions.

## Installation

1. Open Cursor.
2. Go to **Settings → Plugins** (or open the Command Palette and search "Plugins").
3. Search for **WeChat Account Guard** and install.

## Usage examples

- "我的微信号被限制登录了，帮我做个风险分级和申诉清单" (My WeChat account is restricted — help me triage and prepare an appeal)
- "帮我写一条朋友圈文案，介绍我们的新产品" (Write a Moments post for our new product)
- "整理这周客户的跟进记录，标出高意向客户" (Summarize this week's customer follow-ups and flag high-intent leads)

## Repository

- Source: https://github.com/zhuchenyan212/wechat-account-guard
- License: Apache-2.0
- Changelog: [CHANGELOG.md](CHANGELOG.md)
