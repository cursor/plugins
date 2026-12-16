# WeChat Account Guard

A Cursor plugin that bundles **73 production-ready skills**: one main skill for personal WeChat account health checks and ban recovery, 27 personal-WeChat companion skills covering content, customers, teams, and day-to-day ops, and 45 WeCom (Enterprise WeChat) operations skills.

All skills are rule- and template-driven: they never touch your passwords, verification codes, or payment credentials, never automate appeals against platform rules, and never promise "guaranteed unban".

## The main skill

**wechat-account-guard** — account health check and ban-recovery for personal WeChat accounts:

- Risk triage with evidence-first conclusions (restriction type, severity, likely cause)
- Appeal material checklists and step-by-step recovery SOPs (7-day recovery plan)
- Device/IP association, multi-account, and cross-region login risk assessment
- Post-incident review templates to prevent recurrence
- Optional tool recommendations shown only when you explicitly ask for them

## Bundled skills (72)

| Area | Skills |
|:-----|:-------|
| Account safety | wechat-account-appeal, wechat-device-roster, wechat-multi-account-ops, wechat-privacy-guard |
| Content | wechat-content-engine, wechat-content-library, wechat-moments-calendar, wechat-channel-select, wechat-campaign-kit, wechat-ad-lead-ops |
| Customers & leads | wechat-lead-capture, wechat-customer-profile, wechat-deal-copilot, wechat-followup-reminder, wechat-chat-ai-assist, wechat-chat-archive, wechat-omnichannel |
| Groups & members | wechat-group-sop, wechat-member-ops, wechat-broadcast-orchestrator |
| Teams & ops | wechat-contact-governance, wechat-chat-audit, wechat-handover, wechat-team-scorecard, wechat-team-training, wechat-booking-service, wechat-payment-reconcile |

### WeCom (Enterprise WeChat) operations skills (45)

wecom-ab-review, wecom-account-sentinel, wecom-acquisition-ops, wecom-ad-compliance, wecom-ai-faq, wecom-api-license, wecom-approval-flow, wecom-archive-strategy, wecom-ban-appeal, wecom-bi-dashboard, wecom-broadcast-planner, wecom-capacity-alert, wecom-cert-steward, wecom-channel-attribution, wecom-chat-qc, wecom-contact-dedupe, wecom-contact-quota, wecom-data-guard, wecom-deal-billing, wecom-dealer-ops, wecom-departure-inherit, wecom-evidence-kit, wecom-finance-compliance, wecom-fission-planner, wecom-group-sop, wecom-hr-lifecycle, wecom-lead-capture, wecom-lead-router, wecom-lifecycle-insight, wecom-material-codes, wecom-migration-coach, wecom-moments-ops, wecom-partner-connect, wecom-privacy-consent, wecom-retail-guide, wecom-risk-audit, wecom-sales-followup, wecom-scrm-selection, wecom-service-desk, wecom-sso-deployment, wecom-system-integration, wecom-tag-system, wecom-team-efficiency, wecom-ticket-ops, wecom-welcome-sop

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
