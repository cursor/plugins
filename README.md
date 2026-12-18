# Cursor plugins

Official Cursor plugins for popular developer tools, frameworks, and SaaS products. Each plugin is a standalone directory at the repository root with its own `.cursor-plugin/plugin.json` manifest.

## Plugins

| `name` | Plugin | Author | Category | `description` (from marketplace) |
|:-------|:-------|:-------|:---------|:-------------------------------------|
| `teaching` | [Teaching](teaching/) | Cursor | Utilities | Skill mapping, practice plans, and learning retrospectives. |
| `continual-learning` | [Continual Learning](continual-learning/) | Eric Zakariasson | Developer Tools | Incremental transcript-driven memory updates for AGENTS.md using high-signal bullet points only. |
| `cursor-team-kit` | [Cursor Team Kit](cursor-team-kit/) | Eric Zakariasson | Developer Tools | Internal team workflows for CI, code review, shipping, local automation, and verification. |
| `thermos` | [Thermos](thermos/) | Cursor | Developer Tools | Thermo-nuclear branch review: deep security/correctness audits, harsh code-quality rubrics, parallel subagents, thermos orchestration, and optional merge-ready PR flows. |
| `create-plugin` | [Create Plugin](create-plugin/) | Cursor | Developer Tools | Scaffold and validate new agent plugins. |
| `ralph-loop` | [Ralph Loop](ralph-loop/) | Cursor | Developer Tools | Iterative self-referential AI loops using the Ralph Wiggum technique. |
| `ralph-loop-agy` | [Ralph Loop (Antigravity)](ralph-loop-agy/) | Antigravity Team | Developer Tools | Continuous self-referential AI loops for iterative development in Google Antigravity (agy). |
| `ralph-loop-copilot` | [Ralph Loop (Copilot)](ralph-loop-copilot/) | Cursor / Copilot | Developer Tools | Continuous self-referential AI loops for iterative development in GitHub Copilot. |
| `ralph-loop-pi` | [Ralph Loop (Pi)](ralph-loop-pi/) | Cursor / Pi | Developer Tools | Continuous self-referential AI loops for iterative development in Pi (pi.dev). |
| `ralph-loop-claude` | [Ralph Loop (Claude Code)](ralph-loop-claude/) | Cursor / Claude | Developer Tools | Continuous self-referential AI loops for iterative development in Claude Code. |
| `agent-compatibility` | [Agent Compatibility](agent-compatibility/) | Cursor | Developer Tools | CLI-backed repo compatibility scans plus agents that audit startup, validation, and docs against reality. |
| `cli-for-agent` | [CLI for Agents](cli-for-agent/) | Eric Zakariasson | Developer Tools | Patterns for designing CLIs that coding agents can run reliably: flags, help with examples, pipelines, errors, idempotency, dry-run. |
| `pr-review-canvas` | [PR Review Canvas](pr-review-canvas/) | Cursor | Developer Tools | Render PR diffs as review canvases grouped by importance. |
| `docs-canvas` | [Docs Canvas](docs-canvas/) | Cursor | Developer Tools | Render documentation as a navigable canvas. |
| `cursor-sdk` | [Cursor SDK](cursor-sdk/) | Cursor | Developer Tools | Build apps, scripts, and automations with the TypeScript SDK. |
| `origin-apps` | [Origin Apps](origin-apps/) | Cursor | Developer Tools | Skills for building on the Cursor Origin API. Fetch the live spec first, then follow the Origin rules for credentials, scopes, webhooks, paging, and errors. Includes a skill that plans the port of an existing GitHub App. |
| `orchestrate` | [Orchestrate](orchestrate/) | Cursor | Developer Tools | Fan large tasks out across parallel cloud agents with planners, workers, verifiers, and structured handoffs. |
| `pstack` | [pstack](pstack/) | Lauren Tan | Developer Tools | if you want to go fast, go deep first. pstack helps you write less, but higher quality code. rigorous agent workflows you can parallelize with confidence. |
| `pstack-agy` | [pstack (Antigravity)](pstack-agy/) | Lauren Tan / Antigravity | Developer Tools | Rigorous agent engineering workflows and principles adapted for Google Antigravity (agy). |
| `pstack-copilot` | [pstack (Copilot)](pstack-copilot/) | Lauren Tan / Copilot | Developer Tools | Rigorous agent engineering workflows and principles adapted for GitHub Copilot. |
| `pstack-pi` | [pstack (Pi)](pstack-pi/) | Lauren Tan / Pi | Developer Tools | Rigorous agent engineering workflows and principles adapted for Pi (pi.dev). |
| `pstack-claude` | [pstack (Claude Code)](pstack-claude/) | Lauren Tan / Claude | Developer Tools | Rigorous agent engineering workflows and principles adapted for Claude Code. |
| `dyl-stack` | [dyl-stack](dyl-stack/) | Dylan Gattey | Developer Tools | Dylan's agent style on top of pstack: root causes over symptom patches, The Algorithm before design, terse verified delivery, a PR review that fits in a paste, and Figma-to-UI with a visual judge. |
| `advisor` | [Advisor](advisor/) | Cursor | Developer Tools | Consult a stronger model before major decisions, when stuck, and before declaring done. |
| `grok-voice` | [Grok Voice](grok-voice/) | Eric Zakariasson | Developer Tools | Add Grok voice to an app: realtime speech-to-speech, speech-to-text dictation, text-to-speech read-aloud, and a log-driven fix loop for voice sessions. |
| `gmail` | [Gmail](third_party/gmail/) | Cursor | Productivity | Search, read, draft, and manage email. |
| `google-drive` | [Google Drive](third_party/google-drive/) | Cursor | Productivity | Search, read, create, and share files. |
| `google-calendar` | [Google Calendar](third_party/google-calendar/) | Cursor | Productivity | Search events and schedule meetings. |
| `google-docs` | [Google Docs](third_party/google-docs/) | Cursor | Productivity | Read, create, and edit documents. |
| `google-sheets` | [Google Sheets](third_party/google-sheets/) | Cursor | Productivity | Read, write, and append spreadsheet data. |
| `google-slides` | [Google Slides](third_party/google-slides/) | Cursor | Productivity | Create, edit, and render presentations. |
| `google-ads` | [Google Ads](third_party/google-ads/) | Cursor | Integrations | Report on campaigns, research keywords, and make previewed changes. |
| `google-analytics` | [Google Analytics](third_party/google-analytics/) | Cursor | Integrations | Run GA4 reports and manage property configuration. |
| `google-search-console` | [Google Search Console](third_party/google-search-console/) | Cursor | Integrations | Query search performance, inspect URLs, and manage sitemaps. |
| `gong` | [Gong](third_party/gong/) | Cursor | Integrations | Pull account summaries, deal insights, and call briefs. |
| `salesforce` | [Salesforce (Custom)](third_party/salesforce/) | Cursor | Integrations | Query, create, and update records in your org. |
| `playwright` | [Playwright](third_party/playwright/) | Cursor | Integrations | Navigate, click, screenshot, and test in a real browser. |
| `github` | [GitHub](third_party/github/) | Cursor | Integrations | Manage repos, issues, pull requests, and Actions. |
| `ashby` | [Ashby](third_party/ashby/) | Cursor | Integrations | Search candidates, prep interviews, and manage pipeline tasks. |
| `hubspot` | [HubSpot](third_party/hubspot/) | Cursor | Integrations | Search and update contacts, companies, deals, and tickets. |
| `intercom` | [Intercom](third_party/intercom/) | Cursor | Integrations | Search conversations, contacts, and Help Center articles. |
| `zoom` | [Zoom](third_party/zoom/) | Cursor | Integrations | Search meetings, pull transcripts, and work with Zoom Docs. |
| `x` | [X](third_party/x/) | Cursor | Integrations | Search posts, read timelines, pull trends, explore Spaces and communities, manage lists and bookmarks, access X Chat, schedule X calls, and manage livestreams. |
| `clay` | [Clay](third_party/clay/) | Cursor | Integrations | Enrich people and companies, run AI research agents. |
| `circleback` | [Circleback](third_party/circleback/) | Cursor | Integrations | Search meetings, transcripts, action items, and emails. |
| `docusign` | [Docusign](third_party/docusign/) | Cursor | Integrations | Manage envelopes, templates, workflows, and agreements. |
| `navan` | [Navan](third_party/navan/) | Cursor | Integrations | Query expenses, travel bookings, policies, and cards. |
| `profound` | [Profound](third_party/profound/) | Cursor | Integrations | Track AI visibility, sentiment, and citations. |
| `juicebox` | [Juicebox](third_party/juicebox/) | Cursor | Integrations | Query recruiting analytics, shortlists, and sourcing agents. |
| `outreach` | [Outreach](third_party/outreach/) | Cursor | Integrations | Search sequences, prospects, and Kaia meetings. |
| `amplemarket` | [Amplemarket](third_party/amplemarket/) | Cursor | Integrations | Search people and companies, enrich leads, run sequences. |
| `klaviyo` | [Klaviyo](third_party/klaviyo/) | Cursor | Integrations | Manage profiles, segments, campaigns, and flows. |
| `customer-io` | [Customer.io](third_party/customer-io/) | Cursor | Integrations | Build campaigns, manage segments, and query people. |
| `mailerlite` | [MailerLite](third_party/mailerlite/) | Cursor | Integrations | Manage subscribers, groups, campaigns, and automations. |
| `brevo` | [Brevo](third_party/brevo/) | Cursor | Integrations | Manage contacts, email and SMS campaigns, and CRM deals. |
| `typeform` | [Typeform](third_party/typeform/) | Cursor | Integrations | Build forms, analyze responses, and manage contacts. |
| `jotform` | [Jotform](third_party/jotform/) | Cursor | Integrations | Create and edit forms, then read submissions. |
| `semrush` | [Semrush](third_party/semrush/) | Cursor | Integrations | Research keywords, backlinks, traffic, and competitors. |
| `ahrefs` | [Ahrefs](third_party/ahrefs/) | Cursor | Integrations | Research keywords, backlinks, rankings, and site health. |
| `godaddy` | [GoDaddy](third_party/godaddy/) | Cursor | Integrations | Brainstorm domain names and check availability. |
| `upwork` | [Upwork](third_party/upwork/) | Cursor | Integrations | Search talent, post jobs, and manage contracts. |
| `workable` | [Workable](third_party/workable/) | Cursor | Integrations | Search candidates, move pipelines, and manage HR records. |
| `brex` | [Brex](third_party/brex/) | Cursor | Integrations | Query expenses, receipts, bills, cards, and travel. |
| `todoist` | [Todoist](third_party/todoist/) | Cursor | Integrations | Create, find, and complete tasks and projects. |
| `calendly` | [Calendly](third_party/calendly/) | Cursor | Integrations | Check availability and book, cancel, or reschedule. |
| `smartsheet` | [Smartsheet](third_party/smartsheet/) | Cursor | Integrations | Query and update sheets, rows, and workspaces. |
| `wrike` | [Wrike](third_party/wrike/) | Cursor | Integrations | Search projects, create tasks, and post comments. |
| `coda` | [Coda](third_party/coda/) | Cursor | Integrations | Search docs, read pages, and update tables. |
| `guru` | [Guru](third_party/guru/) | Cursor | Integrations | Search company knowledge and draft verified answers. |
| `fireflies` | [Fireflies](third_party/fireflies/) | Cursor | Integrations | Search meeting transcripts, summaries, and action items. |
| `otter` | [Otter.ai](third_party/otter/) | Cursor | Integrations | Search meeting history and pull full transcripts. |
| `fathom` | [Fathom](third_party/fathom/) | Cursor | Integrations | Search meetings and pull transcripts and summaries. |
| `craft` | [Craft](third_party/craft/) | Cursor | Integrations | Search, create, and update documents and daily notes. |
| `mem` | [Mem](third_party/mem/) | Cursor | Integrations | Capture, search, and organize notes and collections. |
| `readwise` | [Readwise](third_party/readwise/) | Cursor | Integrations | Search highlights and Reader documents, save articles. |
| `similarweb` | [Similarweb](third_party/similarweb/) | Cursor | Integrations | Analyze website traffic, audiences, and competitors. |
| `xero` | [Xero](third_party/xero/) | Cursor | Integrations | Read invoices, contacts, payments, bank transactions, and financial reports. |
| `x-ads` | [X Ads](third_party/x-ads/) | Cursor | Integrations | Manage ad campaigns, create ads, track conversions, and pull performance stats. |
| `meta-ads` | [Meta Ads](third_party/meta-ads/) | Cursor | Integrations | Manage campaigns, ads, audiences, and catalogs, and pull performance insights. |
| `attio` | [Attio](third_party/attio/) | Cursor | Integrations | Search and update CRM records, lists, notes, and tasks. |
| `hunter` | [Hunter](third_party/hunter/) | Cursor | Integrations | Find and verify emails, discover companies, and save leads. |
| `stable` | [Stable](third_party/stable/) | Cursor | Integrations | Find mail, read scanned documents, and call Stable API endpoints. |
| `gamma` | [Gamma](third_party/gamma/) | Cursor | Integrations | Generate presentations, documents, and webpages. |
| `teams` | [Teams](third_party/teams/) | Cursor | Productivity | Search, read, and send Microsoft Teams chats and channel messages. |
| `sharepoint` | [SharePoint](third_party/sharepoint/) | Cursor | Productivity | Search and read Microsoft SharePoint sites, document libraries, files, and lists. |
| `power-bi` | [Power BI](third_party/power-bi/) | Cursor | Integrations | Browse Microsoft Power BI workspaces and render report pages. |
| `finance` | [Finance](third_party/finance/) | Cursor | Integrations | Securely connect your accounts so Grok can help with questions about your spending, subscriptions, balances, and investments. |
| `webull` | [Webull](third_party/webull/) | Cursor | Integrations | View accounts, positions, orders, watchlists, and market data. |
| `sp-global` | [S&P Global](third_party/sp-global/) | Cursor | Integrations | Query S&P Capital IQ financials, prices, and transcripts. |
| `interactive-brokers` | [Interactive Brokers](third_party/interactive-brokers/) | Cursor | Integrations | Review positions, balances, P&L, and draft trade instructions. |
| `meltwater` | [Meltwater](third_party/meltwater/) | Cursor | Integrations | Search media and social mentions and pull analytics. |
| `daloopa` | [Daloopa](third_party/daloopa/) | Cursor | Integrations | Pull source-linked fundamentals, KPIs, filings, and prices. |
| `pitchbook` | [PitchBook](third_party/pitchbook/) | Cursor | Integrations | Research private companies, deals, investors, and funds. |
| `excalidraw` | [Excalidraw](third_party/excalidraw/) | Cursor | Integrations | Draw and export hand-drawn diagrams from chat. |
| `google-cloud-bigquery` | [Google Cloud BigQuery](third_party/google-cloud-bigquery/) | Cursor | Integrations | Explore datasets and tables and run SQL queries. |
| `statsig` | [Statsig](third_party/statsig/) | Cursor | Integrations | Inspect and manage feature gates, experiments, dynamic configs, and metrics. |
| `robinhood` | [Robinhood](third_party/robinhood/) | Cursor | Integrations | View portfolios, positions, orders, watchlists, and market data, and trade in a Robinhood Agentic account. |
| `coinbase` | [Coinbase](third_party/coinbase/) | Cursor | Integrations | Check balances, get quotes, and preview or place trades. |
| `etoro-trading` | [eToro Trading](third_party/etoro-trading/) | Cursor | Integrations | View your eToro portfolio, balances, positions, and watchlists, research instruments and traders, and prepare and place trades. |
| `x-money` | [X Money](third_party/x-money/) | Cursor | Integrations | Use your X Money Card, send money to users on X, manage your finances, view your balance and browse through your transaction history. |
| `shopify-store` | [Shopify](third_party/shopify-store/) | Cursor | Integrations | Connect your Shopify store so Grok can answer questions about products, orders, customers, inventory, and sales. |
| `quickbooks-online` | [Intuit QuickBooks](third_party/quickbooks-online/) | Cursor | Finance and Legal | QuickBooks works with Grok Bot to help you manage your business finances, get paid faster and keep key business tasks moving with bots that run on your schedule. See how your business is doing with profit and loss, cash flow, balance sheet, and accounts receivable and payable aging reports, plus sales by customer and product. Compare your profit, revenue, and expenses against similar businesses in your region. Create, send, and follow up on invoices and estimates, set up recurring invoices, and send payment links (US and Canada). Manage customers, products, and employees, review payslips, and preview your next payroll run. Import transactions from a CSV straight into QuickBooks, and get answers about QuickBooks Capital financing. |
| `workday` | [Workday](third_party/workday/) | Cursor | Integrations | Look up workers, organizations, time off, payroll, and recruiting data in Workday. |
| `whatsapp-business` | [WhatsApp Business](third_party/whatsapp-business/) | Cursor | Integrations | Send messages and manage templates, contacts, and phone numbers in WhatsApp Business. |
| `zoho-crm` | [Zoho CRM](third_party/zoho-crm/) | Cursor | Integrations | Work with leads, contacts, accounts, deals, and other Zoho CRM records. |
| `zoho-desk` | [Zoho Desk](third_party/zoho-desk/) | Cursor | Integrations | Work with tickets, contacts, tasks, and knowledge base articles in Zoho Desk. |
| `zoho-books` | [Zoho Books](third_party/zoho-books/) | Cursor | Integrations | Work with contacts, invoices, estimates, and items in Zoho Books. |
| `business-central` | [Microsoft Dynamics 365 Business Central](third_party/business-central/) | Cursor | Integrations | Work with customers, vendors, items, sales and purchase documents, and the general ledger in Business Central. |
| `sap-s4hana-cloud` | [SAP S/4HANA Cloud](third_party/sap-s4hana-cloud/) | Cursor | Integrations | Work with business partners, products, sales and purchase orders, supplier invoices, and journal entry items in SAP S/4HANA Cloud. |
| `dynamics-365-sales` | [Microsoft Dynamics 365 Sales](third_party/dynamics-365-sales/) | Cursor | Integrations | Work with accounts, contacts, leads, opportunities, cases, and activities in Dynamics 365 Sales. |
| `oracle-fusion-cloud-erp` | [Oracle Fusion Cloud ERP](third_party/oracle-fusion-cloud-erp/) | Cursor | Integrations | Work with payables, receivables, general ledger, cash management, expenses, and tax in Oracle Fusion Cloud Financials. |
| `square` | [Square](third_party/square/) | Cursor | Integrations | Work with payments, orders, catalog, customers, and invoices. |
| `tailscale` | [Tailscale](third_party/tailscale/) | Cursor | Integrations | Let Grok Bot reach MCP servers on your private Tailscale network: connect your own tailnet, or your team's company tailnets turned on by a team admin, with each member using their own device. |
| `highlevel` | [HighLevel](third_party/highlevel/) | Cursor | Integrations | Work with contacts, conversations, opportunities, calendars, and payments. |
| `finary` | [Finary](third_party/finary/) | Cursor | Integrations | Read your net worth, accounts, holdings, spending, and budgets. |
| `tiktok-for-business` | [TikTok for Business](third_party/tiktok-for-business/) | Cursor | Integrations | Manage TikTok ad campaigns, ad groups, ads, audiences, creatives, and reports. |
| `gusto` | [Gusto](third_party/gusto/) | Cursor | Integrations | Work with payroll, employees, contractors, time off, and reports. |
| `gopuff` | [Gopuff](third_party/gopuff/) | Cursor | Integrations | Shop Gopuff from Grok Bot through Gopuff's official MCP server. Sign in with your Gopuff account; Gopuff handles the sign-in, and your searches, carts, and orders go to Gopuff under that account, so any order you place is charged and delivered like a normal Gopuff order. |
| `databricks-genie` | [Databricks Genie](third_party/databricks-genie/) | Cursor | Integrations | Ask Databricks Genie questions about your workspace's data in plain language. |
| `lark` | [Lark](third_party/lark/) | Cursor | Integrations | Search, create, and update Lark Suite docs, and read Lark messages and groups. |
| `lark-base` | [Lark Base](third_party/lark-base/) | Cursor | Integrations | Read and update tables, fields, views, and records in Lark Base. |
| `feishu` | [Feishu](third_party/feishu/) | Cursor | Integrations | Search, create, and update Feishu docs, and read Feishu messages and groups. |
| `vanta` | [Vanta](third_party/vanta/) | Cursor | Integrations | Query and remediate compliance tests, controls, frameworks, risks, and vulnerabilities in Vanta. |
| `ringcentral-phone` | [RingCentral Phone](third_party/ringcentral-phone/) | Cursor | Integrations | Read call activity, AI call notes, SMS, voicemail, and fax, and send SMS. |
| `ringcentral-chat` | [RingCentral Chat](third_party/ringcentral-chat/) | Cursor | Integrations | Read team chats and posts, send messages, and manage teams, tasks, and notes. |
| `servicenow` | [ServiceNow](third_party/servicenow/) | Cursor | Integrations | Call the tools your admin publishes on a ServiceNow instance. |
| `rippling` | [Rippling](third_party/rippling/) | Cursor | Integrations | Look up people, time off, and company policy in Rippling, and file time-off requests and draft hires. |
| `onepay` | [OnePay](third_party/onepay/) | Cursor | Integrations | Access your OnePay accounts: balances, transactions, credit, Pay Later, investments, crypto, and rewards. |
| `questrade` | [Questrade](third_party/questrade/) | Cursor | Integrations | Read your Questrade portfolio, get live market data, and discuss potential trades. |
| `tesla` | [Tesla](third_party/tesla/) | Cursor | Integrations | Read your Tesla cars and energy sites, and send commands you confirm. |
| `uber-courier` | [Uber Courier](third_party/uber-courier/) | Cursor | Integrations | Get a price, book, track, and cancel a package delivery on your Uber account. |
| `fitmetrics` | [FitMetrics](third_party/fitmetrics/) | Cursor | Integrations | Review Trainerize clients and check-ins, and update macros, messages, and programs. |
| `mixpanel` | [Mixpanel](third_party/mixpanel/) | Cursor | Integrations | Query events, funnels, flows, and retention in Mixpanel, and manage dashboards, cohorts, experiments, and feature flags. |
| `metricool` | [Metricool](third_party/metricool/) | Cursor | Integrations | Plan and publish social posts, pull metrics and reports, and manage inbox, reviews, and ads across your Metricool brands. |
| `eight-sleep` | [Eight Sleep](third_party/eight-sleep/) | Cursor | Integrations | Connect your Eight Sleep account to see your sleep scores, stages and heart metrics, check your Pod's status and temperature settings, and manage your alarms and your side of the Pod, with your approval for each change. |
| `netsuite` | [NetSuite](third_party/netsuite/) | Cursor | Integrations | Work with records, reports, saved searches, and SuiteQL queries in NetSuite. |
| `front` | [Front](third_party/front/) | Cursor | Integrations | Search conversations, draft and send replies, and manage tags, tasks, and inboxes. |
| `paypal` | [PayPal](third_party/paypal/) | Cursor | Integrations | Work with invoices, orders, refunds, subscriptions, disputes, and transactions in PayPal. |
| `engine` | [Engine](third_party/engine/) | Cursor | Integrations | Search and book hotels, shorten or cancel stays, and check support cases in Engine. |
| `squarespace` | [Squarespace](third_party/squarespace/) | Cursor | Integrations | Brainstorm business names and check domain availability, pricing, and checkout links on Squarespace. |
| `runta` | [Runta](third_party/runta/) | Cursor | Integrations | Create and run persistent agent runtimes, publish ports, and manage egress, checkpoints, and images in Runta. |
| `hospitable` | [Hospitable](third_party/hospitable/) | Cursor | Integrations | Manage short-term rental properties, reservations, calendars, guest messages, tasks, payouts, and owner statements in Hospitable. |
| `close` | [Close](third_party/close/) | Cursor | Integrations | Search and update leads, contacts, opportunities, tasks, and conversations in Close. |
| `factset` | [FactSet](third_party/factset/) | Cursor | Integrations | Query FactSet fundamentals, prices, estimates, ownership, and company data. |
| `redo` | [Redo](third_party/redo/) | Cursor | Integrations | Look up orders and customers, create and process returns, work support tickets, review marketing campaigns and automations, manage fulfillment and inventory, and build analytics reports in Redo. |
| `strava` | [Strava](third_party/strava/) | Cursor | Integrations | Connect your Strava account so Grok can read your activities, stats, and athlete profile to answer questions about your training. You'll share your profile and activity data, including private activities. Access is read-only, and you can disconnect anytime from Strava's My Apps settings. |
| `expensify` | [Expensify](third_party/expensify/) | Cursor | Integrations | Connect your Expensify account so Grok can search your expenses, reports, receipts, and invoices to answer questions about your spending. You'll share the Expensify data your account can already see. Access is read-only, and you can revoke it anytime. |
| `rillet` | [Rillet](third_party/rillet/) | Cursor | Integrations | Query financial reports and manage customers, invoices, bills, contracts, and vendors in Rillet. |
| `item` | [Item](third_party/item/) | Cursor | Integrations | Search, create, and update CRM contacts, companies, and custom objects, run saved views, manage lists, notes, and tasks, and ask the Item assistant about your customer data. |
| `hq` | [HQ](third_party/hq/) | Cursor | Integrations | Read and capture company knowledge, projects, policies, files, and skills, message teammates and bots, and call governed integrations in HQ by Indigo. |
| `createos` | [CreateOS](third_party/createos/) | Cursor | Integrations | Deploy and manage projects, environments, deployments, domains, logs, cron jobs, security scans, templates, and sandboxes on NodeOps CreateOS. |
| `fiscal-ai` | [Fiscal.ai](third_party/fiscal-ai/) | Cursor | Integrations | Pull source-linked financials, filings, ratios, prices, segments, KPIs, ownership, fund letters, and news from Fiscal.ai. |
| `lmty` | [LMTY](third_party/lmty/) | Cursor | Integrations | Read tracked competitors, competitive intelligence reports, change logs, evidence, social mentions, and market feeds for your products, and browse LMTY's public company, product, and person profiles, with their event calendars and connections. |
| `sabre-developer-hub` | [Sabre Developer Hub](third_party/sabre-developer-hub/) | Cursor | Integrations | Search and read Sabre Developer Hub documentation, OpenAPI specs, and Sabre-published agent skills for travel APIs, SDKs, and product collections. |
| `freshbooks` | [FreshBooks](third_party/freshbooks/) | Cursor | Finance and Legal | Manage invoices, clients, expenses, bills, time tracking, and accounting reports. |
| `campfire` | [Campfire](third_party/campfire/) | Cursor | Finance and Legal | Pull financial statements, ledgers, AR/AP, revenue recognition, and close status, and ask Ember about your books. |
| `easyship` | [Easyship](third_party/easyship/) | Cursor | Integrations | Compare courier rates, create shipments, buy labels, book pickups, track parcels, and read shipping analytics across 550+ couriers. |
| `folk` | [folk](third_party/folk/) | Cursor | Integrations | Search and update people, companies, deals, notes, tasks, and interactions, enrich contacts, and run email campaigns in folk. |
| `shopback` | [ShopBack](third_party/shopback/) | Cursor | Integrations | Search ShopBack merchants and in-store brands, read offers and cashback terms, find products by name or photo, search hotels and flights, and create tracked shopping trips. |
| `ploid` | [Ploid](third_party/ploid/) | Cursor | Integrations | Search people, run source-reviewed research on one person, and build verified lists of people and decision-makers from Ploid's people index. |
| `reddit` | [Reddit](third_party/reddit/) | Cursor | Integrations | Search and read Reddit posts, comments, communities, and profiles. |
| `lemlist` | [lemlist](third_party/lemlist/) | Cursor | Integrations | Create multichannel outreach campaigns, build and preview sequences, add and enrich leads, manage CRM contacts, work inbox replies, read campaign stats, and check deliverability and DNS health in lemlist. |
| `apero` | [Apero](third_party/apero/) | Cursor | Integrations | Connect agents to Apero, the restaurant reservation platform built for Québec, through Apero's official MCP server. |
| `bill` | [BILL](third_party/bill/) | Cursor | Finance and Legal | Connect BILL to Grok for instant visibility into your company’s payables, receivables, and spend. Search bills, payments, invoices, and card transactions, and summarize what’s due, outstanding, or trending. Access is read-only and runs as each signed-in user: same data, same access, same permissions as BILL itself. |
| `publer` | [Publer](third_party/publer/) | Cursor | Integrations | Create, schedule, and publish social media posts, manage drafts, ideas, labels, and media, and review analytics and competitor performance in Publer. |
| `artlist` | [Artlist](third_party/artlist/) | Artlist | Integrations | Generate images, videos, music, and voice-overs with AI, and find licensed music and sound effects in the Artlist catalog. |
| `capital-one-shopping` | [Capital One Shopping](third_party/capital-one-shopping/) | Cursor | Integrations | Check Capital One Shopping Rewards rates and coupon codes for online stores, compare rewards across retailers, browse featured deals, and view your rewards balance and shopping trip status (US only). |
| `scalable-capital` | [Scalable Capital](third_party/scalable-capital/) | Cursor | Integrations | Explore your Scalable portfolio. Review and confirm supported orders in chat, then approve them in the Scalable app. Agentic Investing connects your Scalable account to Grok or Grok Bot once you have authorised it. Grok or Grok Bot can then view account information and place orders. AI makes mistakes. Scalable Capital does not review or monitor Grok or Grok Bot and does not provide investment advice. Grok’s and Grok Bot’s responses and actions are subject exclusively to the terms of xAI. You bear the risks of investing. |
| `orion-sleep` | [Orion Sleep](third_party/orion-sleep/) | Cursor | Integrations | Control your Orion Sleep System temperature, schedule, and settings. Set yourself away, add a guest, and even read your sleep insights. |
| `webex` | [Webex](third_party/webex/) | Cursor | Integrations | Search and manage Webex meetings, summaries, transcripts, messages, files, call insights, and Vidcast videos through Cisco's Webex Suite MCP server. |
| `esky` | [eSky](third_party/esky/) | Cursor | Integrations | List eSky destination countries and search and compare flight-and-hotel holiday packages, with prices, hotel details, and booking links. |
| `newegg` | [Newegg](third_party/newegg/) | Cursor | Integrations | Search Newegg products and deals on computer hardware and electronics, compare prices and ratings, and read product details before buying on newegg.com. |
| `vonage` | [Vonage](third_party/vonage/) | Cursor | Integrations | Search the Vonage developer docs and get API references, SDK details, code samples, tutorials, and troubleshooting help for Vonage APIs. |
| `wego` | [Wego](third_party/wego/) | Cursor | Integrations | Search and compare live flights and hotels on Wego, find airports and cities, look up public holidays, and get checkout links to book. |
| `binance` | [Binance](third_party/binance/) | Cursor | Integrations | Read live Binance market data with no sign-in, including USDⓈ-M futures prices, price tickers, order books, candlesticks, and funding rates. |
| `glassnode` | [Glassnode](third_party/glassnode/) | Cursor | Integrations | Look up the crypto assets and metrics Glassnode covers, read metric metadata, and fetch on-chain and market metrics for one or many assets. |
| `seatgeek` | [SeatGeek](third_party/seatgeek/) | Cursor | Integrations | Search SeatGeek for concerts, sports, theater, and other live events, browse dates, venues, and starting prices, and see ticket listings by section and row. |
| `luxury-escapes` | [Luxury Escapes](third_party/luxury-escapes/) | Cursor | Integrations | Search Luxury Escapes hotel offers, compare pricing, ratings, and included amenities, and get links to book each offer on Luxury Escapes. |
| `wolfram` | [Wolfram](third_party/wolfram/) | Cursor | Integrations | Get computed answers from Wolfram\|Alpha, run Wolfram Language code, and search Wolfram documentation. |
| `dewa` | [DEWA](third_party/dewa/) | Cursor | Integrations | Check DEWA bill balances, browse DEWA services, find EV chargers and Customer Happiness Centers, get support options, and read news from Dubai Electricity and Water Authority. |
| `morpho` | [Morpho](third_party/morpho/) | Cursor | Integrations | Read live Morpho vault, market, position, and docs data, and prepare unsigned transactions for your own wallet to sign. Never signs or sends. |
| `redocly` | [Redocly](third_party/redocly/) | Cursor | Integrations | Write, lint, and document APIs with Redocly. Skills for Redocly CLI, lint rules, and Redocly docs projects, plus live search across the Redocly docs. |
| `airtasker` | [Airtasker](third_party/airtasker/) | Cursor | Integrations | Browse and post Airtasker tasks, review the offers on your tasks, hire a Tasker by accepting an offer, and look up user profiles. |
| `tactiq` | [Tactiq](third_party/tactiq/) | Cursor | Integrations | Search your Tactiq meetings and read their details, summaries, action items, AI artifacts, transcripts, and transcript excerpts. |
| `phrase` | [Phrase](third_party/phrase/) | Cursor | Integrations | Read, search, and update Phrase Strings, TMS, Language AI, Quality Evaluator, style guides, and Connectors data, and look up Phrase guides and knowledge base articles in Phrase. |
| `stack-overflow` | [Stack Overflow](third_party/stack-overflow/) | Cursor | Integrations | Search your company's Stack Overflow Internal knowledge base and read the full answers, with links back to each source. |
| `alchemy` | [Alchemy](third_party/alchemy/) | Cursor | Integrations | Read balances, prices, NFTs, transfers, and other on-chain data across 100+ chains, simulate and trace transactions, and manage apps and gas policies with Alchemy. |
| `canny` | [Canny](third_party/canny/) | Cursor | Integrations | Search, create, and organize ideas and insights, see the revenue behind each request, manage companies, users, and the public portal, and write changelog entries in Canny. |
| `assemblyai` | [AssemblyAI](third_party/assemblyai/) | Cursor | Integrations | Transcribe audio and video, label speakers, translate and summarize transcripts, pull out action items, and redact PII with AssemblyAI. |
| `quantum-metric` | [Quantum Metric](third_party/quantum-metric/) | Cursor | Integrations | Run analytics queries, funnels, and dashboard cards, analyze drop-off, and summarize sessions and replays in Quantum Metric. |
| `taskade` | [Taskade](third_party/taskade/) | Cursor | Integrations | Manage projects, tasks, AI agents, and automations, edit and build Taskade Genesis apps, and copy App Kits in Taskade. |
| `axiom` | [Axiom](third_party/axiom/) | Cursor | Integrations | Query logs, traces, and metrics, explore service maps, and create and manage dashboards, monitors, and notifiers in Axiom. |
| `plivo` | [Plivo](third_party/plivo/) | Cursor | Integrations | Send SMS, make calls, buy and manage phone numbers, diagnose failed calls and messages, and call any Plivo API operation with Plivo. |
| `pinata` | [Pinata](third_party/pinata/) | Cursor | Integrations | Upload files to public or private IPFS, organize them into groups, create gateway links, pin by CID, and vectorize files with Pinata. |
| `artificial-analysis` | [Artificial Analysis](third_party/artificial-analysis/) | Cursor | Integrations | Compare AI models and API providers on intelligence, price, speed, and latency, and rank image, video, speech, and music models with Artificial Analysis benchmarks. |
| `magic-hour` | [Magic Hour](third_party/magic-hour/) | Cursor | Integrations | Generate and edit images and video, including face swap, lip sync, talking photos, and translation, and create music and speech with Magic Hour. |
| `pixverse` | [PixVerse](third_party/pixverse/) | Cursor | Integrations | Generate and edit videos and images, create speech and music, use templates and effects, and finish footage with timeline edits in PixVerse. |
| `ipinfo` | [IPinfo](third_party/ipinfo/) | Cursor | Integrations | Look up IP address data, geolocation, and network ownership, detect VPNs, proxies, Tor, and residential proxies, and check your quota with IPinfo. |
| `deliverect` | [Deliverect](third_party/deliverect/) | Cursor | Integrations | Read orders, sales and billing reports, stores and opening hours, menus and schedules, and operational issues such as paused channels and failed orders in Deliverect. |
| `paperform` | [Paperform](third_party/paperform/) | Cursor | Integrations | Build and publish forms that take payments and bookings, summarize submissions, build and test Stepper workflows, and send Papersign documents in Paperform. |
| `raindrop` | [Raindrop.io](third_party/raindrop/) | Cursor | Integrations | Search, save, and organize bookmarks, collections, tags, and highlights, and find misplaced, mistagged, duplicate, or broken bookmarks in Raindrop.io. |
| `rocketreach` | [RocketReach](third_party/rocketreach/) | Cursor | Integrations | Search people and companies with buyer signals, look up verified emails and phone numbers, enrich companies, and verify email addresses with RocketReach. |
| `pollo` | [Pollo AI](third_party/pollo/) | Cursor | Integrations | Generate and edit images, video, speech, and music with many models, estimate credits, transcribe and translate video, and assemble cuts in Pollo AI. |
| `tolstoy` | [Tolstoy](third_party/tolstoy/) | Cursor | Integrations | Create images and videos from your store's products, manage your media library and read store analytics with Tolstoy. Once a brand connects them in Tolstoy, the Tolstoy Agent also reaches Instagram, Meta Ads, Pinterest, YouTube, OpenAI Ads (ChatGPT Ads), Gorgias, Triple Whale, Attentive, Yotpo, Judge.me, Okendo, Postscript, Rebuy, Nosto, Klevu, Bazaarvoice, Smile.io, Loop Returns, AfterShip, Feedonomics, Channable, Akeneo and Brandfolder. |
| `fish-audio` | [Fish Audio](third_party/fish-audio/) | Cursor | Integrations | Generate speech, clone and design voices, transcribe audio, make sound effects, images, and video, and build Story Studio audiobooks and podcasts with Fish Audio. |
| `gleap` | [Gleap](third_party/gleap/) | Cursor | Integrations | Triage tickets and reply to customers, manage contacts and CRM pipelines, write help center articles, and run surveys, emails, and outbound messages in Gleap. |
| `shipbook` | [Shipbook](third_party/shipbook/) | Cursor | Integrations | Search app logs, read Loglytics classified errors and fired alerts, and check daily stats and release health in Shipbook. |
| `process-street` | [Process Street](third_party/process-street/) | Cursor | Integrations | Start and manage workflow runs, assign and update tasks, fill in form fields, record approvals, and edit data set records in Process Street. |
| `oobit` | [Oobit](third_party/oobit/) | Cursor | Integrations | Pay online with single-use Oobit virtual cards: check your balance and confirm each purchase in chat before a card is issued. |
| `tomba` | [Tomba](third_party/tomba/) | Cursor | Integrations | Find, verify, and enrich B2B email contacts, look up phone numbers and company data, and manage leads and credits with Tomba. |
| `fair-value-calculator` | [Fair Value Calculator](third_party/fair-value-calculator/) | Cursor | Integrations | Look up fair value, quality scores, and buy rules for 40,000+ stocks, compare and screen them, check your portfolio and market valuation, and manage a watchlist. |
| `emailit` | [Emailit](third_party/emailit/) | Cursor | Integrations | Send transactional email, verify domains and DMARC, manage contacts, audiences, and segments, and run campaigns, automations, forms, and webhooks in Emailit. |
| `formaloo` | [Formaloo](third_party/formaloo/) | Cursor | Integrations | Build forms with fields, logic, and themes, work with submissions, build apps and dashboards, and set up integrations in Formaloo. |
| `templated` | [Templated](third_party/templated/) | Cursor | Integrations | Render images, PDFs, and MP4 videos from Templated templates, and manage templates, folders, uploads, and fonts. |
| `redirhub` | [RedirHub](third_party/redirhub/) | Cursor | Integrations | Create redirects, branded short links, QR codes, and site migrations, connect domains and check DNS, and read click stats and access logs with RedirHub. |
| `convirza` | [Convirza](third_party/convirza/) | Cursor | Integrations | Report on calls and attribution, score agents, provision and route tracking numbers, send SMS broadcasts, and manage webhooks, users, and AI voice agents in Convirza. |
| `leadspicker` | [Leadspicker](third_party/leadspicker/) | Cursor | Integrations | Search and count B2B companies and people, import them into private prospect lists, and create draft outreach sequences in Leadspicker, without sending anything. |
| `jepto` | [Jepto](third_party/jepto/) | Cursor | Integrations | Query live ads, analytics, and search data for your clients, track KPIs and budgets, pause or enable Google Ads campaigns, and build reports in Jepto. |
| `shortsintel` | [ShortsIntel](third_party/shortsintel/) | Cursor | Integrations | Research short-form video niches, look up videos, creators, hashtags, and sounds, search Meta and TikTok ad libraries, and track what changes with ShortsIntel. |
| `italic` | [Italic](third_party/italic/) | Cursor | Integrations | Search, recap, save, and edit your voice notes, manage settings and workflows, and approve or discard the drafts your workflows prepared in Italic. |
| `evaboot` | [Evaboot](third_party/evaboot/) | Cursor | Integrations | Build Sales Navigator searches from a prompt, export leads and lists, find and verify emails, schedule recurring exports, and push leads to your CRM with Evaboot. |
| `windsor-ai` | [Windsor.ai](third_party/windsor-ai/) | Cursor | Integrations | Query data from Google, Meta, TikTok, LinkedIn, and Microsoft ads, GA4, CRMs, and 350+ sources, run confirmed ad and social changes, and schedule exports with Windsor.ai. |
| `adplug` | [AdPlug](third_party/adplug/) | Cursor | Integrations | Read Google, Meta, LinkedIn, and Microsoft Ads performance, research keywords and competitor ads, and preview and apply campaign changes with AdPlug. |
| `the-drive-ai` | [The Drive AI](third_party/the-drive-ai/) | Cursor | Integrations | Find, read, and reorganize files across Google Drive, OneDrive, SharePoint, and Dropbox with undoable changesets, and share, request, and sign files in The Drive AI. |
| `easypdf` | [easyPDF](third_party/easypdf/) | Cursor | Integrations | Edit PDF text with original fonts, compress, merge, split, rotate, protect, watermark, translate, and convert PDFs to Word, Excel, or PowerPoint with easyPDF. |
| `keboola` | [Keboola](third_party/keboola/) | Cursor | Integrations | Explore and query project data, build and run SQL transformations and flows, debug jobs, and manage Data Streams, data apps, and semantic models in Keboola. |
| `phare` | [Phare](third_party/phare/) | Cursor | Integrations | Check and manage uptime monitors, heartbeats, incidents, maintenance windows, status pages, and alert rules in Phare. |
| `grain` | [Grain](third_party/grain/) | Cursor | Integrations | Search meetings, notes, action items, and transcripts, pull company dossiers, deals, and coaching feedback, and create clips and stories in Grain. |
| `facturadirecta` | [FacturaDirecta](third_party/facturadirecta/) | Cursor | Integrations | Find invoices and expenses, create draft invoices and estimates, record payments, reconcile bank transactions, and read payroll, tax forms, and reports in FacturaDirecta. |
| `ambrook` | [Ambrook](third_party/ambrook/) | Cursor | Integrations | Read profit and loss, balance sheets, transactions, invoices, bills, and attachments, export reports, and search help articles in Ambrook. Read-only. |
| `insertchat` | [InsertChat](third_party/insertchat/) | Cursor | Integrations | Triage the calls and chats your AI receptionist and chatbot handled, draft replies, look up leads, read reports, and add knowledge pages in InsertChat. |
| `zarla` | [Zarla](third_party/zarla/) | Cursor | Integrations | Build, edit, design, preview, and publish websites hosted by Zarla, from page blocks and SEO to logos and photos. |
| `dadan` | [Dadan](third_party/dadan/) | Cursor | Integrations | Search, edit, transcribe, translate, and share videos, generate meeting notes, track viewer analytics, and manage playlists, folders, and recording requests in Dadan. |
| `contextqa` | [ContextQA](third_party/contextqa/) | Cursor | Integrations | Write, generate, and run browser, mobile, and API tests, investigate failures, analyze pull request impact, and reproduce bugs with ContextQA. |
| `subbly` | [Subbly](third_party/subbly/) | Cursor | Integrations | Manage products, bundles, subscriptions, customers, orders, invoices, coupons, inventory, and webhooks in your Subbly store. |
| `mailslurp` | [MailSlurp](third_party/mailslurp/) | Cursor | Integrations | Render emails on real clients, run inbox placement tests, manage sending connections and sender warmup, and look up API references with MailSlurp. |
| `buzzfy` | [Buzzfy](third_party/buzzfy/) | Cursor | Integrations | Read Instagram stats, comments, and DMs, research what goes viral in your niche, and publish, schedule, and reply after you approve, with Buzzfy. |
| `signal-house` | [Signal House](third_party/signal-house/) | Cursor | Integrations | Send and track SMS and MMS, buy and release phone numbers, register and appeal 10DLC brands and campaigns, and check wallet spend in Signal House. |
| `linqsender` | [LinqSender](third_party/linqsender/) | Cursor | Integrations | Check LinkedIn campaign status and skipped actions, read results and replies, manage people and the do-not-contact list, and prepare campaigns in LinqSender. |
| `submagic` | [Submagic](third_party/submagic/) | Cursor | Integrations | Caption and edit videos with Iris, cut YouTube videos into short clips, publish to social accounts, and read post performance with Submagic. |
| `creative-claw` | [Creative Claw](third_party/creative-claw/) | Cursor | Integrations | Generate and edit images, videos, and speech, edit media, manage brand themes, Characters, assets, and multi-shot films, and track credits with Creative Claw. |
| `paidsync` | [PaidSync.ai](third_party/paidsync/) | Cursor | Integrations | Campaign management, keyword research, ad copy and bidding for Google Ads, Meta Ads (Facebook, Instagram), LinkedIn Ads and TikTok Ads. Also Microsoft Ads, Snapchat Ads and ChatGPT Ads, plus budgets, PPC audits, ROAS reporting, GA4 and Tag Manager, from Cursor. |
| `dealmachine` | [DealMachine](third_party/dealmachine/) | Cursor | Integrations | Search and export US properties, find owners and comparable sales, look up people, and enrich properties and contacts by address, APN, phone, email, or name with DealMachine. |
| `relay` | [Relay](third_party/relay/) | Cursor | Integrations | Read your Relay business banking accounts, balances, transactions, cards, bank statements, contacts, catalog items, and invoices. |
| `pylon` | [Pylon](third_party/pylon/) | Cursor | Integrations | Work with issues, accounts, contacts, knowledge base articles, and tasks in Pylon. |
| `beacons` | [Beacons](third_party/beacons/) | Cursor | Integrations | Work with your Beacons creator account: link in bio, store, media kit, email, affiliate links, analytics, and brand deals. |
| `parcellab` | [parcelLab](third_party/parcellab/) | Cursor | Integrations | Configure parcelLab journeys, tracking pages, returns portals, and campaigns, look into orders, and query delivery analytics. |
| `anydo` | [Any.do](third_party/anydo/) | Cursor | Integrations | Find and create Any.do tasks, lists, and boards, set reminders, and check your connected calendars. |
| `leadpages` | [Leadpages](third_party/leadpages/) | Cursor | Integrations | Create, edit, and publish Leadpages landing pages, sites, blogs, and ad campaigns. |
| `reap` | [reap](third_party/reap/) | Cursor | Integrations | Turn long videos into short clips with captions, reframing, and dubbing, then schedule or publish them with reap. |
| `raygun` | [Raygun](third_party/raygun/) | Cursor | Integrations | Investigate errors, traces, and slow pages in Raygun, tie them to deployments, and look at customer sessions. |
| `takeprofit` | [TakeProfit](third_party/takeprofit/) | Cursor | Integrations | Write and validate Indie indicator scripts, manage alerts and watchlists, and run strategy backtests on TakeProfit (Charting.com). |
| `officina` | [officina.it](third_party/officina/) | Cursor | Integrations | Read your officina.it workshop data: customers, vehicles, worksheets, quotes, invoices, and the calendar. Read-only. |
| `buildy` | [Buildy](third_party/buildy/) | Cursor | Integrations | Create, edit, preview, and publish websites, web apps, online stores, and sales funnels with Buildy. |
| `reachkit` | [Reachkit](third_party/reachkit/) | Cursor | Integrations | Find B2B leads with verified emails, write sequences, launch and track cold email campaigns, and answer replies with Reachkit. |
| `getimg` | [getimg.ai](third_party/getimg/) | Cursor | Integrations | Generate and edit images, video, music, speech, and sound effects with your getimg.ai account. |
| `bilance` | [Bilance](third_party/bilance/) | Cursor | Integrations | Ask about your Bilance spending, budgets, recurring payments, and net worth, and tidy up your records. Never moves money. |
| `apogee` | [Apogee](third_party/apogee/) | Cursor | Integrations | Bulk-launch, manage, and analyze ads across many Meta, TikTok, and Snapchat ad accounts with Apogee. |
| `cobl` | [Cobl](third_party/cobl/) | Cursor | Integrations | Answer RFPs from your past bids, get deal and account context, prepare proposals and follow-ups, and keep the CRM current with Cobl. |
| `loot` | [Loot](third_party/loot/) | Cursor | Integrations | See your Loot line of credit: available credit, upcoming payments, and recent activity. Read-only. |
| `smartlead` | [Smartlead](third_party/smartlead/) | Cursor | Integrations | Manage Smartlead cold email campaigns, leads, mailboxes, inbox replies, and analytics. |
| `whatsable` | [Whatsable](third_party/whatsable/) | Cursor | Integrations | Send WhatsApp messages and templates, manage chats, contacts, broadcasts, and AI agents, and read analytics with Whatsable. |
| `acquisity` | [Acquisity](third_party/acquisity/) | Cursor | Integrations | Run Acquisity cold email campaigns, the AI SDR inbox, lead search, and CRM. |
| `premierecopilot` | [PremiereCopilot](third_party/premierecopilot/) | Cursor | Integrations | Edit your open Premiere Pro or DaVinci Resolve timeline: cuts, captions, reframing, effects, titles, rough cuts, and viral clips. |
| `planoly` | [Planoly](third_party/planoly/) | Cursor | Integrations | Plan, create, schedule, and analyze social posts, and manage media, brand voice, the Instagram inbox, and automations in Planoly. |
| `parloa` | [Parloa](third_party/parloa/) | Cursor | Integrations | Review, edit, test, and compare Parloa AI agents, simulations, evaluations, and knowledge. |
| `zendesk` | [Zendesk](third_party/zendesk/) | Cursor | Integrations | Investigate tickets, customer history, queues, and knowledge, draft replies and internal notes, and update tickets in Zendesk with your existing permissions. To use this plugin, please enroll in the Zendesk Bridge from Zendesk Admin Center > AI > External AI. Read the announcement https://support.zendesk.com/hc/en-us/articles/11485591370650. |
| `crimson-health` | [Crimson Health](third_party/crimson-health/) | Cursor | Integrations | Read your Crimson Health medications, labs, wearable trends, and goals, and add journal notes. |
| `usercall` | [usercall](third_party/usercall/) | Cursor | Integrations | Run voice and text interviews with real users from Cursor, and get themes and real quotes back. |
| `twelfth` | [Twelfth](third_party/twelfth/) | Cursor | Integrations | Ask about the products, suppliers, sales, inventory, pricing, projects and actions you are allowed to see in your Twelfth workspace. |
| `fyn` | [FYN](third_party/fyn/) | Cursor | Integrations | Read-only personal finance for AI agents: budgets, receipts, net worth, and bills. |
| `sitewarming` | [SiteWarming](third_party/sitewarming/) | Cursor | Integrations | Manage your SiteWarming domain portfolio in plain language: domain reports, warming status, guided launches, tracked domains, and DNS setup. |
| `veriacta` | [VeriActa](third_party/veriacta/) | Cursor | Integrations | Get the official text of EU and national law, read from each government's own source, quoted in full with its citation. |
| `spiderlook` | [Spiderlook](third_party/spiderlook/) | Cursor | Integrations | Research rivals using your Spiderlook projects, stored posts, ads, website evidence, metrics, signals, and sales battlecards. |
| `lufthaven` | [Lufthaven](third_party/lufthaven/) | Cursor | Integrations | Live flight status, airport security wait times, Starlink Wi-Fi checks, and Google Flights fare search. |
| `planewx` | [PlaneWX](third_party/planewx/) | Cursor | Integrations | Weather decision support for general aviation pilots: WX Scores and briefings for your flights, scored against your own aircraft and personal minimums. |
| `repslog` | [REPSLog](third_party/repslog/) | Cursor | Integrations | Log and review work hours for Real Estate Professional Status (REPS) and short-term rental material participation. |
| `publora` | [Publora](third_party/publora/) | Cursor | Integrations | Draft, schedule and publish social media posts on LinkedIn, X, Instagram, Threads, TikTok, YouTube, Facebook, Bluesky, Mastodon and Telegram. |
| `fitnito` | [Fitnito](third_party/fitnito/) | Cursor | Integrations | Gym software for independent gyms and studios. Run your schedule, members and bookings from chat. |
| `juicer` | [Juicer](third_party/juicer/) | Cursor | Integrations | Find social posts across networks, create and moderate social feeds, read feed analytics, and schedule posts on your connected channels. |
| `masonry` | [Masonry](third_party/masonry/) | Cursor | Integrations | Make AI videos in your own Masonry workspace: short reels, UGC-style product ads, captioned shorts, voiceovers and music, plus images. |
| `instafill` | [Instafill.ai](third_party/instafill/) | Cursor | Integrations | Fill any PDF form from your files, saved profiles, or a few lines of text, search your form library, and download the finished document. |
| `perigon` | [Perigon](third_party/perigon/) | Cursor | Integrations | Search, monitor, and analyze the world's news in real time. |
| `leanscaper` | [LeanScaper](third_party/leanscaper/) | Cursor | Integrations | Ask about your huddles, LeanBoards, LeanDocs, customers, and jobs in LeanScaper, and create, update, or move cards. |
| `17track` | [17TRACK](third_party/17track/) | Cursor | Integrations | Track a package by number and see its latest carrier scan, including the time and location when available. |
| `receiptor-ai` | [Receiptor AI](third_party/receiptor-ai/) | Cursor | Integrations | Get your receipts and invoices ready for your accountant. |
| `ppc-io` | [PPC.io](third_party/ppc-io/) | Cursor | Integrations | Postclick audits the landing page your ads send people to and tells you what to change on it. |
| `tripsy` | [Tripsy LLC](third_party/tripsy/) | Cursor | Integrations | Tripsy connects AI assistants to your travel plans. |
| `proofsource` | [Proofsource](third_party/proofsource/) | Cursor | Integrations | Proofsource shows how AI answer engines (ChatGPT, Claude, Perplexity, Google AI Overviews and more) answer your buyers' questions: whether they name your brand, which competitors they recommend instead, which sources they cite, and whether the fixes you ship move those numbers. |
| `sleek` | [Sleek](third_party/sleek/) | Cursor | Integrations | Sleek designs real, editable mobile app screens from a plain-language brief. |
| `gloriads` | [Gloriads](third_party/gloriads/) | Cursor | Integrations | Ask Grok about your Amazon Ads: spend, sales, ACOS, campaigns, keywords, search terms and rules across every marketplace. |
| `jet` | [JET](third_party/jet/) | Cursor | Integrations | JET city mobility: ask how to get from A to B and get a door-to-door route with a JET shared e-scooter on a live map, with time and price. |
| `trendwidget` | [TrendWidget](third_party/trendwidget/) | Cursor | Integrations | Live trending searches for Korea, the US and Japan, refreshed about every 10 minutes, with a short summary of why each keyword is trending, related news and breaking headlines. |
| `connecteam` | [Connecteam](third_party/connecteam/) | Cursor | Integrations | Run your deskless team smarter |
| `ordalie` | [Ordalie](third_party/ordalie/) | Cursor | Integrations | Free global legal-entity, person, IP and real-estate KYC/KYB intelligence across 28 national company registries (24 instant-search + 4 on-demand) and global GLEIF LEI (200+ countries), 8 global sanctions and cross-debarment lists (including World Bank & Canada SEMA), EU ESMA financial licenses and sanctions, US SEC EDGAR/Form D/FDA recalls, EU TED & FR BOAMP procurement, official PEPs and ICIJ Offshore Leaks. |
| `checkmyads` | [CheckMyAds](third_party/checkmyads/) | Cursor | Integrations | Audit Google Ads accounts, find wasted spend and make changes from chat. |
| `hexby` | [Hexby](third_party/hexby/) | Cursor | Integrations | Describe an app, page, or component, and Hexby turns your ideas into interactive designs you can explore and refine. |
| `dotsy` | [Dotsy](third_party/dotsy/) | Cursor | Integrations | Build and publish websites from chat. |
| `leapio` | [Leapio](third_party/leapio/) | Cursor | Integrations | Go-to-market analytics that drive revenue and action, not just insights. |
| `humetric` | [HuMetric](third_party/humetric/) | Cursor | Integrations | HuMetric connects opted-in professionals with recruiters, starting with semiconductor and tech talent in Taiwan. |
| `simpledock` | [SimpleDock](third_party/simpledock/) | Cursor | Integrations | SimpleDock is dock appointment scheduling for warehouses, distribution centers, and 3PLs. |
| `eclincher` | [Eclincher](third_party/eclincher/) | Cursor | Integrations | Eclincher connects Grok to your full social media stack: publishing, unified inbox, and analytics across all major networks, including Facebook, Instagram, LinkedIn, X, and YouTube. |
| `minds` | [Minds](third_party/minds/) | Cursor | Integrations | Build synthetic Audiences and run Studies for concept testing, message testing, and segment comparison with Minds. |
| `aiapply` | [AiApply](third_party/aiapply/) | Cursor | Integrations | Job search with AiApply: find jobs, review matches, track applications, and set up Auto Apply from chat. |
| `snippet` | [Snippet](third_party/snippet/) | Cursor | Integrations | Snippet helps creators review brand deals, sponsorship rates, and brand email through their connected Snippet account. |
| `oneup` | [OneUp](third_party/oneup/) | Cursor | Integrations | OneUp is a social media scheduling tool. |
| `rho` | [Rho](third_party/rho/) | Cursor | Integrations | Access your Rho business banking accounts, balances, transactions, statements, and company financial data through Rho's hosted MCP server. |
| `helpdesky` | [Helpdesky](third_party/helpdesky/) | Cursor | Integrations | A helpdesk app for customer support and software documentation for apps and sites. |
| `revensi` | [Revensi LLC](third_party/revensi/) | Cursor | Integrations | Build your next AI agent from a blueprint. |
| `agentmash` | [AgentMash](third_party/agentmash/) | Cursor | Integrations | AgentMash lets a person search the posts they saved on X, LinkedIn, Instagram, Reddit, YouTube, and Facebook. |
| `memoket` | [Memoket](third_party/memoket/) | Cursor | Integrations | Memoket is an AI voice recorder and companion app that turns meetings and conversations into transcripts, summaries, briefs, and action items. |
| `daydream` | [Daydream](third_party/daydream/) | Cursor | Integrations | Describe a song and Daydream makes it: an original instrumental, up to two minutes, in the genre, mood, tempo and key you ask for, or a seamless loop for a game level. |
| `section-store` | [Section Store](third_party/section-store/) | Cursor | Integrations | Build Shopify bundles and cart drawers in Section Store from chat. |
| `morel` | [Morel](third_party/morel/) | Cursor | Integrations | Morel is a social food app (morel.app). |
| `nonito` | [Nonito](third_party/nonito/) | Cursor | Integrations | Nonito is a customer engagement platform for e-commerce brands (WhatsApp, SMS and email). |
| `noticed` | [noticed](third_party/noticed/) | Cursor | Integrations | noticed brings together who you know, your relationship history, and who on your team can make an introduction. |
| `versatly` | [Versatly](third_party/versatly/) | Cursor | Integrations | Trustline Sign is e-signature for AI agents and people. |
| `sota2` | [SOTA2](third_party/sota2/) | Cursor | Integrations | Find and compare AI solutions by industry and task. |
| `asinrating` | [ASINRating](third_party/asinrating/) | Cursor | Integrations | ASINRating is a read-only MCP connector that gives AI agents structured Amazon shopping intelligence: Top-100 BSR rankings, product profiles, price and price-change history, category briefs, and side-by-side comparisons across core subcategories. |
| `grocerypulse` | [GroceryPulse](third_party/grocerypulse/) | Cursor | Integrations | Compares a grocery list across Canadian chains in 16 cities (all 10 provincial capitals), with dated prices, coverage and links to each store's own product pages. |
| `salsmart` | [Salsmart](third_party/salsmart/) | Cursor | Integrations | Search Israeli supermarket prices by Hebrew or English name, manufacturer or exact barcode. |
| `podtyper` | [Podtyper](third_party/podtyper/) | Cursor | Integrations | Turn a Spotify, Apple Podcasts, YouTube, or direct audio link into a transcript. Podtyper labels who spoke when and infers speaker names. Track progress, search transcripts and read timestamped excerpts and saved insights. |
| `runneth` | [Runneth](third_party/runneth/) | Cursor | Integrations | Runneth is Motion's creative strategy teammate. Connect it and your assistant hands off any question that depends on your brand's ads, so you get answers from your real results instead of general advice. |
| `polymarket` | [Polymarket](third_party/polymarket/) | Cursor | Integrations | Live Polymarket data in your agent: search markets and events, check current odds, order books, price history, trades, top holders, leaderboards and comments. Read-only, no account needed, and it never places trades. |
| `nansen` | [Nansen](third_party/nansen/) | Cursor | Integrations | Nansen brings onchain analytics into Grok Bot and Cursor. Ask about a token, a wallet, or what Smart Money is doing, and get answers from Nansen's labeled data across 30+ chains, including Ethereum, Solana, Base, Hyperliquid and Bitcoin: token info and holders, who bought or sold, Smart Money flows, a token screener, wallet portfolios, PnL and counterparties. Sign in with a Nansen account over OAuth. The 13 data tools are read-only and use Nansen API credits. Three zero-credit feedback tools let users report a bad answer to Nansen. Nothing trades, signs or moves funds. |
| `snaplii` | [Snaplii](third_party/snaplii/) | Cursor | Integrations | Pay and save with Snaplii, a pre-funded account with user-controlled permissions and spending limits. Authorize AI spending without sharing your credit card and save an extra 5-10% through gift cards from 500+ brands in Canada and the US. |
| `agentline` | [AgentLine](third_party/agentline/) | Cursor | Integrations | AgentLine gives your AI agent a real phone number. From Grok Bot or Cursor, the agent can create voice agents with custom prompts and voices, buy and release numbers, place outbound calls, answer inbound calls automatically, read transcripts and inbound SMS, and receive call events by webhook or polling. Docs: https://docs.agentline.cloud |
| `askedith` | [AskEdith](third_party/askedith/) | Cursor | Integrations | AskEdith helps families find care for an aging parent. Tell it a city and what you need, and it shows nearby assisted living, memory care, nursing homes, home care agencies, rehab after a hospital stay, elder law attorneys, hospice and other senior care services. Each result has ratings, an address, a phone number and a website. It covers more than 1 million providers across the US, is free, and needs no sign-up. |
| `nubank` | [Nubank (Nu Pagamentos S.A.)](third_party/nubank/) | Cursor | Integrations | Nubank for Agents lets eligible Nubank customers in Brazil ask about their account and credit card activity and request supervised Pix payments. Customers review and approve each payment in the Nubank app. The connector cannot authorize or execute a transfer. |
| `mailchimp` | [Mailchimp](third_party/mailchimp/) | Cursor | Integrations | Manage audiences, segments, campaigns, and reports. |
| `onenote` | [OneNote](third_party/onenote/) | Cursor | Productivity | Browse, read, create, and update Microsoft OneNote notebooks, sections, and pages. |
| `ajel` | [Ajel](third_party/ajel/) | Cursor | Integrations | Search and explore breaking Saudi, regional, and global news from Ajel in 10 languages. Access the latest headlines, search published articles, explore Saudi government service guides, and retrieve original source links. Free, read-only access with no registration or API key required. |
| `find-your-great` | [Find Your Great](third_party/find-your-great/) | Cursor | Integrations | Find Your Great gives you private feedback and coaching, drawn from your actual work. It reads your meetings and messages each day, takes meeting notes with no bot joining the call, and tells you what's working and what's holding you back, each point linked to its source. This connector lets your assistant read that record: "I was told I don't push back enough. Does my work show that?", "What did I do last week?" It reads your activities, meetings, feedback and job search. |
| `productboard` | [Productboard](third_party/productboard/) | Cursor | Integrations | Search and update Productboard features and roadmaps, read and edit specs and documents, and log customer feedback. |
| `spiking` | [Spiking](third_party/spiking/) | Cursor | Integrations | Spiking gives Grok read-only access to US stock filing data: institutional fund moves from SEC 13F filings, open-market insider trades from Form 4, the Holy Grail portfolio aggregated from top funds, a single ticker's smart-money picture, and Spiking's ticker alerts. Ask "Which funds added NVDA last quarter?" or "Show insider buys over $1M this month". The tools only read data and cannot trade or change accounts. Sign-in is OAuth with a Spiking login. Market information only, not investment advice. |
| `leadconnector` | [LeadConnector](third_party/leadconnector/) | Cursor | Integrations | Run your CRM, marketing, and payments from GrokBot |
| `3gpp-scout` | [3GPP Scout](third_party/3gpp-scout/) | Cursor | Integrations | Search 3GPP specifications, TDocs and meeting decisions, with spec number, version and clause on every excerpt. Follow a spec or topic and read its updates. |
| `shiftbrook` | [Shiftbrook](third_party/shiftbrook/) | Cursor | Integrations | Run your staff rota from Grok Bot. Ask who's working, who's off or late, what leave, swaps and timesheets are waiting, and ask for changes like "Put Jo on Friday 9 to 5" or "Approve Amy's leave". Every change is shown as a preview first and saved only after you say yes. For Shiftbrook owners, admins and managers, on every plan including Free. |
| `moneycoach` | [MoneyCoach](third_party/moneycoach/) | Cursor | Integrations | Securely connect your bank accounts in the EU and US with MoneyCoach. Ask about your own spending, bills, budgets, savings goals and net worth through 12 read-only tools. |
| `memoring` | [MemoRing](third_party/memoring/) | Cursor | Integrations | Search the meetings, conversations and voice memos recorded with your MemoRing smart ring: transcripts, summaries, follow-ups and saved memories. Read-only. Sign in with your MemoMind account. |
| `everyn` | [Everyn](third_party/everyn/) | Cursor | Integrations | Run AI workflows across entire datasets from Cursor. Use Everyn to enrich, classify, research, and transform CSV rows, monitor runs, and export structured results. |
| `blotato` | [Blotato](third_party/blotato/) | Cursor | Integrations | Blotato helps creators, marketers, and businesses manage their social media. In one conversation, organize a week of scheduled posts, coordinate publishing schedules across connected social accounts, and review publishing status. |
| `wander` | [Wander.com](third_party/wander/) | Cursor | Integrations | Search vacation homes on Wander, check availability, and estimate the price of a stay. Booking and payment happen on wander.com. |
| `molecular-pour` | [Molecular Pour](third_party/molecular-pour/) | Cursor | Integrations | Molecular Pour is a drink library built on flavor chemistry: each ingredient is mapped to its aroma compounds, and drinks bring together ingredients that share or complement them. |
| `releve-de-compte` | [Relevé de Compte](third_party/releve-de-compte/) | Cursor | Integrations | Compare les produits bancaires proposés en France avec des chiffres à jour, en euros pour votre cas : livrets d'épargne, crédits immobiliers et à la consommation, assurance de prêt, frais d'assurance-vie et de PER, cartes bancaires. Les pages officielles des établissements sont relues en continu ; chaque offre porte la date de son relevé et le lien de sa source. Lecture seule, sans compte ni connexion, aucune donnée personnelle demandée. Indique aussi l'offre en tête d'un comparatif et le lien pour être prévenu gratuitement quand elle change. |
| `guruwalk` | [GuruWalk](third_party/guruwalk/) | Cursor | Integrations | Find and book free walking tours (pay-what-you-want, led by local guides) and paid activities, tickets and day trips in 1,000+ cities. Search a city, check live availability for a date, time and group size, read itinerary, languages, meeting point and verified reviews, and get a booking link to guruwalk.com. Read-only, no sign-in needed. |
| `howbridge` | [HowBridge](third_party/howbridge/) | Cursor | Integrations | HowBridge (好運器, 0523.tw) ships consolidated parcels from our Shenzhen warehouse in mainland China to Taiwan. This plugin gives Grok read-only access to our public tools: China-to-Taiwan shipping fee estimates (sea express and air), Taiwan import tax estimates, Taiwan CCC tariff code lookup with import rules, product-to-tariff-code suggestions, Taiwan simplified customs declaration rules, and HCT oversize fees for the Taiwan last mile. No sign-in, no personal data. Results are estimates; final amounts follow Taiwan Customs and the weighed parcel. |
| `ditty-cards` | [Ditty Cards](third_party/ditty-cards/) | Cursor | Integrations | Find the right animated e-card from Ditty (ditty.studio), and the right words to go with it. Say who it's for and the occasion, and it shows matching cards as previews: a 3D character dancing to a song, some singing along. Pick one, get help writing a short message, and get a private link with the card, names and message already filled in. Free to use, no account needed, and nothing is bought or sent from the chat. |
| `growpulse` | [GrowPulse](third_party/growpulse/) | Cursor | Integrations | GrowPulse turns greenhouse climate into agronomic decisions. Connect your GrowPulse account to ask about climate, VPD, irrigation, harvest vs. projections, packing, crop health, phenology and labor, and get answers from your own greenhouse data. Read-only access (OAuth 2.0 with PKCE); each account only sees the greenhouses and modules it can access in GrowPulse. |
| `suncani-hvar` | [Sunčani Hvar](third_party/suncani-hvar/) | Cursor | Integrations | Search Sunčani Hvar hotels on the island of Hvar, check live availability and get price quotes with direct booking links. Read-only, no login needed. |
| `desert-luxury-estates` | [Desert Luxury Estates](third_party/desert-luxury-estates/) | Cursor | Integrations | Find live availability and all-inclusive prices for luxury vacation homes with private pools in Palm Springs, Palm Desert, Rancho Mirage, Indian Wells and La Quinta, direct from Desert Luxury Estates. Search homes by dates, guests, city, bedrooms or pets, see home details, amenities and photos, and get an itemized quote for one home and dates with a link to book direct. Read-only, no sign-in. |
| `expandeo` | [Expandeo.com](third_party/expandeo/) | Cursor | Integrations | Expandeo.com is a price comparison service for e-shops in 22 countries in Europe and in the United States. Connect it to your AI assistant and ask: search products by name, model, brand or barcode (EAN), filter by price, e-shop, brand, size or color, see offers sorted from the cheapest (incl. price per kg, liter or piece), compare products, find cheaper alternatives and check the price history to see if the current price is a good deal. Prices come from e-shop feeds, usually updated daily; links lead to the e-shop. Sorted by price, never by payment from e-shops. Free, read-only, no account. |
| `fastexpert` | [FastExpert](third_party/fastexpert/) | Cursor | Integrations | FastExpert helps home buyers and sellers find the right real estate agent and explore homes across the United States. |
| `brain-memory` | [Brain Memory](third_party/brain-memory/) | Cursor | Integrations | Long-term memory shared across your AI tools. It remembers your decisions, preferences and lessons, with your consent, and recalls them in Grok, ChatGPT, Claude and Cursor, so you never re-explain yourself. |
| `secondinbox` | [SecondInbox](third_party/secondinbox/) | Cursor | Integrations | Give your AI assistant its own temporary email (temp mail). It creates disposable inboxes, waits for new emails and reads them to you. |
| `affogato-ai` | [Affogato AI](third_party/affogato-ai/) | Cursor | Integrations | Affogato is a creative studio for AI images, video and audio. Describe what you want and Affogato makes it: images from a prompt, image edits, short videos from a prompt or an image, voiceovers in library voices, and product photos placed into ad scenes. It gives access to 120+ image, video and audio models through one account, and everything is saved to your Affogato library. Requires an Affogato account; generations use the credits of the connected workspace. |
| `tovel-ai` | [Tovel AI](third_party/tovel-ai/) | Cursor | Integrations | Connects your assistant to the meeting recordings in your Tovel account. Search recordings and transcripts, read existing summaries, decisions and risks, and review action items, with links back to the original recording. Read-only: it cannot record, upload, send messages, change tasks or delete anything. Access follows your Tovel workspace role and the permissions you approve. Requires a Tovel account with a subscription that includes assistant connections. |
| `clappie` | [Clappie](third_party/clappie/) | Cursor | Integrations | Clappie is a teleprompter app for iPhone and Android. Ask Grok for a script and it lands in the app split into scenes, with the lines to say and the shot notes, ready to read next to the front camera. Before a take you can share one still of a scene with Grok for 10 minutes; Grok compares the shot with the notes and can suggest a change, which you accept or ignore in the app. Clappie generates no images, video or audio, strips location data from the still and deletes it within 5 minutes after the share ends. Sign in with your email; a new email gets an account. |
| `filify` | [Filify](third_party/filify/) | Cursor | Integrations | Creators on Filify ask about their own campaigns in plain language: which ones they're approved on, their tracking links and discount codes, their gift cards and what the brief asks them to post. Read-only, and each creator sees only their own data. |
| `expedia` | [Expedia](third_party/expedia/) | Cursor | Integrations | Search Expedia hotels by destination and dates from Grok Bot through Expedia's MCP server. No Expedia account or sign-in is needed. |
| `opendoor` | [Opendoor](third_party/opendoor/) | Cursor | Integrations | Opendoor helps you understand your home value, compare selling options and plan the cost of your next home. Get an estimated home-value range for your U.S. property, compare selling traditionally with selling to Opendoor, and estimate what you could walk away with with either option. Explore how your sale proceeds could fund your next purchase and estimate mortgage rates and monthly payments based on your assumptions. Ask product and process questions with answers from the Opendoor Help Center. |
| `bigcommerce` | [BigCommerce](third_party/bigcommerce/) | Cursor | Integrations | Run your BigCommerce stores with a conversation. You can ask "Do we have this in stock?" or "Can you update this product description?" and get right to work. Connect your store to find and update products, check inventory, and look up orders and customer details. Whether you're refreshing your catalog before a sale or answering a customer's question about an order, you can take care of it. |
| `y-combinator` | [Y Combinator](third_party/y-combinator/) | Cursor | Integrations | The official Y Combinator MCP server. Sign in with a YC account to search the YC company directory, Startup Library, blog, launches, meetups, and jobs. YC founders and eligible YC startup staff also unlock Bookface and YC Agent tools (founder directory, warm intros, hiring, and company tools), scoped to their account permissions. |
| `boom-pay` | [Boom Pay](third_party/boom-pay/) | Cursor | Integrations | Connect Boom, the leasing operating system, to work with your leasing data in plain language. Search leads and properties, track showings and applications, and analyze conversion, listing performance and calls across one property or a whole portfolio. |
| `chartd` | [Chartd](third_party/chartd/) | Cursor | Integrations | Find public Chartd events in the US and Canada. Compare venues and local times on event cards, then open a listing for details and admission options. No Chartd sign-in is needed. The connector is read-only. |
| `cheapestinindia` | [CheapestInIndia](third_party/cheapestinindia/) | Cursor | Integrations | Shopping search and price tracker for India. Search products across 200+ Indian online stores, see recent price drops, check price history and compare prices. Results appear as product cards with links to the store. Read-only, with no account or sign-in. |
| `codekagu` | [CodeKagu](third_party/codekagu/) | Cursor | Integrations | CodeKagu is an AI code reviewer. This connector lets developers look up saved GitHub pull request reviews, see which commit was reviewed, and understand findings alongside PR discussions, repository documentation, and team rules. Users sign in to CodeKagu and choose which repositories to share. |
| `convoke` | [Convoke](third_party/convoke/) | Cursor | Integrations | Convoke gives your agent access to an up-to-date biopharma intelligence database of drug development programs, their clinical trials and upcoming catalysts. |
| `emma` | [Emma](third_party/emma/) | Cursor | Integrations | Ask Emma about your accounts, spending, budgets, subscriptions and savings. Connect your Emma account to get read-only answers based on your financial data. Available with Emma Plus, Pro and Ultimate, including eligible free trials. |
| `flinger` | [Flinger](third_party/flinger/) | Cursor | Integrations | Your AI builds it. Flinger runs it. Put your website or web app your AI assistant just built online, without leaving the conversation. Ask your assistant to publish your project and Flinger uploads it and returns a live web address. It also checks status and usage, updates apps in place, downloads the latest deployed code, and offers a design guide and review. No signup is needed to try it, and secrets like .env files are never uploaded. |
| `gestaoclick` | [GestãoClick](third_party/gestaoclick/) | Cursor | Integrations | Ask about your GestãoClick ERP data in plain language: customers, products and stock, sales, quotes, service orders, purchases, receivables, payables and invoices, with sign-in through your GestãoClick account. |
| `hotelprice` | [HotelPrice](third_party/hotelprice/) | Cursor | Integrations | Compare indicative hotel prices for your whole stay, check property details and open HotelPrice with your dates and guests to confirm availability and book. |
| `liftplan` | [LiftPlan](third_party/liftplan/) | Cursor | Integrations | LiftPlan is a strength training log. Connect your account to read your workouts, track estimated 1RM and volume, log sessions and build training plans by chatting. |
| `mindmention` | [MindMention](third_party/mindmention/) | Cursor | Integrations | MindMention helps brands and marketing agencies monitor AI search visibility, analyze competitor mentions and citations, audit websites, and discover opportunities to improve their AEO and GEO strategies. Its MCP server gives authenticated users access to their brand data and research workflows. |
| `open-academy` | [Open Academy](third_party/open-academy/) | Cursor | Integrations | Open Academy is a free, open-source MCP for learning. Connect it to your AI chat and ask it to teach any subject. It checks what you already know, teaches step by step, and brings reviews back so what you learn sticks. You can study a ready-made course or build one from a textbook or your notes. |
| `realanalytica` | [RealAnalytica](third_party/realanalytica/) | Cursor | Integrations | Connect to RealAnalytica with OAuth. Search and manage contacts and transactions, work with tasks, notes, lists and sequences, and use communications and Atlas tools according to the permissions you grant. Available tools depend on your account and selected permissions. |
| `stealthcrx` | [StealthCRX](third_party/stealthcrx/) | Cursor | Integrations | Ask about your residential construction sites. StealthCRX gives your agent read-only access to your sites' daily reports and findings, with a link to each day's report as evidence. |
| `surrounders` | [Surrounders](third_party/surrounders/) | Cursor | Integrations | Find and book local services from independent Pros and local businesses: massage, cleaning, personal training, yoga, beauty and more. Ask in your own words with a service, a town, a day, a language or a budget, see prices and free times, and get a link to book on Surrounders. Every service is paid in person. Read-only, no sign-in. |
| `tenured` | [Tenured](third_party/tenured/) | Cursor | Integrations | Tenured gives AI agents current, cited lessons and practitioner playbooks across product, design, marketing, sales, engineering, and video. |
| `traveldeals` | [TravelDeals](third_party/traveldeals/) | Cursor | Integrations | TravelDeals helps travelers decide where and when to stay using dated hotel price records. They can check a city's least expensive months, find destinations within a nightly budget, compare hotels on the same stay basis and find lower-priced check-in dates. Each result links to a TravelDeals price report. Travelers can check current prices and terms on the website. The app only reads published measurements. It cannot check availability, hold rooms, sign users up, book or take payment. |
| `trip-com` | [Trip.com](third_party/trip-com/) | Cursor | Integrations | Looking for your next flight? Search and compare flights directly in Grok with Trip.com! Whether you have specific dates in mind or flexible travel plans, explore fares and find a flight that fits your schedule and budget. |
| `upsmith` | [UpSmith](third_party/upsmith/) | Cursor | Integrations | UpSmith runs AI agents for home-services shops (HVAC, plumbing, electrical). This plugin lets shop owners and staff use Grok to operate their UpSmith agents. |
| `wonder-film` | [Wonder](third_party/wonder-film/) | Cursor | Integrations | Answers how-to questions about AI filmmaking from Learn on Wonder, the home of modern filmmaking. Ask how to direct an AI film shot by shot, keep characters consistent, make footage feel cinematic, or make anime, ads and trailers, and get the masterclass, session or Jam that covers it, with a link to watch it free on joinwonder.film. Read-only, no sign-in. |
| `wren` | [Wren](third_party/wren/) | Cursor | Integrations | Wren gives Grok handwriting. Ask it to write a page for your notebook, draw a diagram, sketch a graph, or work through a problem step by step, and Wren puts it in your notes as real ink, the kind you can edit, move, and write on top of. It even handles Arabic handwriting, right to left, with the letters joined up properly. You connect your Wren account once, then you can create notes, find old ones, and keep everything organized from inside Grok. It works on iPad and on the web, and it is already listed in the official MCP Registry as ai.wrenapp/wren. |
Author values match each plugin’s `plugin.json` `author.name` (Cursor lists `plugins@cursor.com` in the manifest).

## Repository structure

This is a multi-plugin marketplace repository. The root `.cursor-plugin/marketplace.json` lists all plugins, and each plugin has its own manifest:

```
plugins/
├── .cursor-plugin/
│   └── marketplace.json       # Marketplace manifest (lists all plugins)
├── plugin-name/
│   ├── .cursor-plugin/
│   │   └── plugin.json        # Per-plugin manifest
│   ├── skills/                # Agent skills (SKILL.md with frontmatter)
│   ├── rules/                 # Cursor rules (.mdc files)
│   ├── mcp.json               # MCP server definitions
│   ├── README.md
│   ├── CHANGELOG.md
│   └── LICENSE
└── ...
```

## Auto-merging new third-party plugins

The [Auto-merge new plugins](.github/workflows/auto-merge-new-plugins.yml) workflow merges a pull request without a human reviewer when all of these are true for its head commit:

- It only adds files inside one new `third_party/<name>/` folder, adds that plugin's entry to `.cursor-plugin/marketplace.json`, and adds its row to the table above. It doesn't edit or remove anything, and it doesn't touch any other plugin, workflow, or file.
- The new folder holds only `.cursor-plugin/plugin.json`, `mcp.json`, `README.md`, `CHANGELOG.md`, `LICENSE`, and images in `assets/`. No symlinks or executable files.
- The plugin has no skills, rules, hooks, commands, or agents, and every MCP server is a fixed `https://` URL rather than a local command.
- The README row's description matches the marketplace entry.
- The [Validate plugins](.github/workflows/validate-plugins.yml) workflow passed.
- The review bot posted a `success` commit status with the context `plugin-review/tests`, and that is the newest status with that context.

Everything else, including drafts, waits for a person. [`scripts/check-new-plugin-pr.mjs`](scripts/check-new-plugin-pr.mjs) does the diff check, and you can run it locally with `node scripts/check-new-plugin-pr.mjs origin/main <head>`.

### Posting the review status

After the review bot has tested a submission (connected to its MCP server, listed tools, and made a read-only call), it posts a commit status on the pull request's head commit:

```bash
gh api repos/cursor/plugins/statuses/<head-sha> \
  -f state=success \
  -f context=plugin-review/tests \
  -f description="Connected, listed 12 tools, read-only call passed" \
  -f target_url=<link to the test log>
```

If the tests fail, it posts `state=failure` with the same context. A status belongs to one commit, so any new push needs a new status.

Only accounts with write access to this repository, or GitHub Apps installed on it with the commit statuses permission, can post statuses here, so contributors and workflows running from forks can't. The workflow also ignores the status unless its creator is listed in the `PLUGIN_REVIEW_BOT_LOGINS` repository variable (comma-separated logins, for example `plugin-review[bot]`). Until that variable is set, nothing is merged automatically.

To see what the workflow would decide for a pull request without merging it, run the workflow manually from the Actions tab with the pull request number and leave **merge** off.

## License

MIT
