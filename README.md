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
| `agent-compatibility` | [Agent Compatibility](agent-compatibility/) | Cursor | Developer Tools | CLI-backed repo compatibility scans plus agents that audit startup, validation, and docs against reality. |
| `cli-for-agent` | [CLI for Agents](cli-for-agent/) | Eric Zakariasson | Developer Tools | Patterns for designing CLIs that coding agents can run reliably: flags, help with examples, pipelines, errors, idempotency, dry-run. |
| `pr-review-canvas` | [PR Review Canvas](pr-review-canvas/) | Cursor | Developer Tools | Render PR diffs as review canvases grouped by importance. |
| `docs-canvas` | [Docs Canvas](docs-canvas/) | Cursor | Developer Tools | Render documentation as a navigable canvas. |
| `cursor-sdk` | [Cursor SDK](cursor-sdk/) | Cursor | Developer Tools | Build apps, scripts, and automations with the TypeScript SDK. |
| `origin-apps` | [Origin Apps](origin-apps/) | Cursor | Developer Tools | Skills for building on the Cursor Origin API. Fetch the live spec first, then follow the Origin rules for credentials, scopes, webhooks, paging, and errors. Includes a skill that plans the port of an existing GitHub App. |
| `orchestrate` | [Orchestrate](orchestrate/) | Cursor | Developer Tools | Fan large tasks out across parallel cloud agents with planners, workers, verifiers, and structured handoffs. |
| `pstack` | [pstack](pstack/) | Lauren Tan | Developer Tools | if you want to go fast, go deep first. pstack helps you write less, but higher quality code. rigorous agent workflows you can parallelize with confidence. |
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
| `lmty` | [LMTY](third_party/lmty/) | Cursor | Integrations | Read tracked competitors, competitive intelligence reports, change logs, evidence, social mentions, and market feeds for your products, and browse LMTY's public Markets, event timelines, and company, product, and person profiles. |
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
| `bill` | [BILL](third_party/bill/) | Cursor | Finance and Legal | Work with bills, vendors, invoices, customers, and payments in BILL. |
| `publer` | [Publer](third_party/publer/) | Cursor | Integrations | Create, schedule, and publish social media posts, manage drafts, ideas, labels, and media, and review analytics and competitor performance in Publer. |
| `artlist` | [Artlist](third_party/artlist/) | Artlist | Integrations | Generate images, videos, music, and voice-overs with AI, and find licensed music and sound effects in the Artlist catalog. |
| `capital-one-shopping` | [Capital One Shopping](third_party/capital-one-shopping/) | Cursor | Integrations | Check Capital One Shopping Rewards rates and coupon codes for online stores, compare rewards across retailers, browse featured deals, and view your rewards balance and shopping trip status (US only). |
| `scalable-capital` | [Scalable Capital](third_party/scalable-capital/) | Cursor | Integrations | View your Scalable Capital portfolios, holdings, cash, savings, and market data, manage watchlists, alerts, and groups, and preview or place trades and savings plans. |
| `orion-sleep` | [Orion Sleep](third_party/orion-sleep/) | Cursor | Integrations | Control your Orion Sleep System temperature, schedule, and settings. Set yourself away, add a guest, and even read your sleep insights. |
| `webex` | [Webex](third_party/webex/) | Cursor | Integrations | Search and manage Webex meetings, summaries, transcripts, messages, files, call insights, and Vidcast videos through Cisco's Webex Suite MCP server. |
| `esky` | [eSky](third_party/esky/) | Cursor | Integrations | Get travel information from eSky, the online travel agency, such as the destination countries eSky covers. |
| `newegg` | [Newegg](third_party/newegg/) | Cursor | Integrations | Browse Newegg deals on computer hardware and electronics, with item names, images, and prices. |
| `vonage` | [Vonage](third_party/vonage/) | Cursor | Integrations | Search the Vonage developer docs and get API references, SDK details, code samples, tutorials, and troubleshooting help for Vonage APIs. |
| `wego` | [Wego](third_party/wego/) | Cursor | Integrations | Search and compare live flights and hotels on Wego, find airports and cities, look up public holidays, and get checkout links to book. |
| `binance` | [Binance](third_party/binance/) | Cursor | Integrations | Read live Binance market data, such as futures price tickers. |
| `glassnode` | [Glassnode](third_party/glassnode/) | Cursor | Integrations | Look up the crypto assets Glassnode covers and its on-chain and market data for Bitcoin, Ethereum, and more. |
| `seatgeek` | [SeatGeek](third_party/seatgeek/) | Cursor | Integrations | Search SeatGeek for concerts, sports, and other live events, with dates, venues, and starting ticket prices. |
| `luxury-escapes` | [Luxury Escapes](third_party/luxury-escapes/) | Cursor | Integrations | Search Luxury Escapes hotel offers by name, with guest ratings and links to the offer on Luxury Escapes. |
| `wolfram` | [Wolfram](third_party/wolfram/) | Cursor | Integrations | Get computed answers from Wolfram\|Alpha, run Wolfram Language code, and search Wolfram documentation. |
| `dewa` | [DEWA](third_party/dewa/) | Cursor | Integrations | Read the latest news from Dubai Electricity and Water Authority (DEWA). |
| `morpho` | [Morpho](third_party/morpho/) | Cursor | Integrations | Read live Morpho vault, market, position, and docs data, and prepare unsigned transactions for your own wallet to sign. Never signs or sends. |
| `redocly` | [Redocly](third_party/redocly/) | Cursor | Integrations | Write, lint, and document APIs with Redocly. Skills for Redocly CLI, lint rules, and Redocly docs projects, plus live search across the Redocly docs. |
| `airtasker` | [Airtasker](third_party/airtasker/) | Cursor | Integrations | Browse the Airtasker marketplace, post tasks, and accept offers. |
| `tactiq` | [Tactiq](third_party/tactiq/) | Cursor | Integrations | Search your Tactiq meetings and read their summaries, action items, and transcripts. |
| `phrase` | [Phrase](third_party/phrase/) | Cursor | Integrations | Work with the Phrase language platform for translation, terminology, and quality checks. |
| `stack-overflow` | [Stack Overflow](third_party/stack-overflow/) | Cursor | Integrations | Search trusted answers and knowledge from your company's Stack Overflow Internal site. |
| `alchemy` | [Alchemy](third_party/alchemy/) | Cursor | Integrations | Read token prices, NFTs, transfers, and other blockchain data across 100+ chains, and manage your Alchemy apps. |
| `canny` | [Canny](third_party/canny/) | Cursor | Integrations | See what customers ask for in Canny, what each request is worth, and what to build next. |
| `assemblyai` | [AssemblyAI](third_party/assemblyai/) | Cursor | Integrations | Transcribe audio and video, identify speakers, and summarize, translate, or redact transcripts with AssemblyAI. |
| `quantum-metric` | [Quantum Metric](third_party/quantum-metric/) | Cursor | Integrations | Analyze funnels, errors, friction, and session replays in Quantum Metric to fix digital experience issues. |
| `taskade` | [Taskade](third_party/taskade/) | Cursor | Integrations | Work with your Taskade projects, tasks, AI agents, automations, and Taskade Genesis apps. |
| `axiom` | [Axiom](third_party/axiom/) | Cursor | Integrations | Search logs, query metrics, follow traces, and build dashboards and alerts in Axiom. |
| `plivo` | [Plivo](third_party/plivo/) | Cursor | Integrations | Send SMS and WhatsApp messages, make calls, and manage phone numbers on your Plivo account. |
| `pinata` | [Pinata](third_party/pinata/) | Cursor | Integrations | Upload, share, and manage files on Pinata. |
| `artificial-analysis` | [Artificial Analysis](third_party/artificial-analysis/) | Cursor | Integrations | Compare AI models and API providers on intelligence, price, speed, and latency with Artificial Analysis benchmarks. |
| `magic-hour` | [Magic Hour](third_party/magic-hour/) | Cursor | Integrations | Create and edit images and video with Magic Hour, such as text-to-image, image-to-video, face swap, and lip sync. |
| `pixverse` | [PixVerse](third_party/pixverse/) | Cursor | Integrations | Create and edit videos and images with PixVerse through conversation. |
| `ipinfo` | [IPinfo](third_party/ipinfo/) | Cursor | Integrations | Look up IP address geolocation, network ownership, and VPN, proxy, and Tor detection with IPinfo. |
| `deliverect` | [Deliverect](third_party/deliverect/) | Cursor | Integrations | Ask about your restaurant's sales, orders, menus, and opening hours across locations and channels in Deliverect. |
| `paperform` | [Paperform](third_party/paperform/) | Cursor | Integrations | Create Paperform forms that take payments, bookings, and signatures, and analyze the results. |
| `raindrop` | [Raindrop.io](third_party/raindrop/) | Cursor | Integrations | Search, save, and organize your bookmarks in Raindrop.io. |
| `rocketreach` | [RocketReach](third_party/rocketreach/) | Cursor | Integrations | Find people and companies, get verified emails and phone numbers, and enrich accounts with RocketReach. |
| `pollo` | [Pollo AI](third_party/pollo/) | Cursor | Integrations | Generate and edit images and video with leading models through one Pollo AI sign-in, with credit estimates. |
| `tolstoy` | [Tolstoy](third_party/tolstoy/) | Cursor | Integrations | Create images and videos from your store's products, manage your media library, and read store analytics with Tolstoy. |
| `fish-audio` | [Fish Audio](third_party/fish-audio/) | Cursor | Integrations | Generate lifelike speech, clone voices, and transcribe audio with Fish Audio. |
| `gleap` | [Gleap](third_party/gleap/) | Cursor | Integrations | Triage Gleap support tickets, reply to customers, manage contacts and CRM pipelines, and write help center articles. |
| `shipbook` | [Shipbook](third_party/shipbook/) | Cursor | Integrations | Investigate app issues with Shipbook's classified errors and log search. |
| `process-street` | [Process Street](third_party/process-street/) | Cursor | Integrations | Work with Process Street workflows, workflow runs, tasks, users, and data sets. |
| `oobit` | [Oobit](third_party/oobit/) | Cursor | Integrations | Pay online with single-use Oobit virtual cards, confirming each purchase in chat. |
| `tomba` | [Tomba](third_party/tomba/) | Cursor | Integrations | Find, verify, and enrich B2B email contacts with Tomba. |
| `fair-value-calculator` | [Fair Value Calculator](third_party/fair-value-calculator/) | Cursor | Integrations | Look up fair value, quality scores, and buy rules for 40,000+ stocks, screen them, and check your portfolio. |
| `emailit` | [Emailit](third_party/emailit/) | Cursor | Integrations | Send email, verify domains, and manage campaigns and webhooks in Emailit. |
| `formaloo` | [Formaloo](third_party/formaloo/) | Cursor | Integrations | Build and manage Formaloo forms, submissions, apps, and integrations. |
| `templated` | [Templated](third_party/templated/) | Cursor | Integrations | Render images, PDFs, and MP4 videos from your Templated templates. |
| `redirhub` | [RedirHub](third_party/redirhub/) | Cursor | Integrations | Set up domain redirects, branded short links, and dynamic QR codes, and fix domain DNS with RedirHub. |
| `convirza` | [Convirza](third_party/convirza/) | Cursor | Integrations | Work with Convirza call tracking, conversation analytics, phone numbers, SMS outreach, and AI voice agent reviews. |
| `leadspicker` | [Leadspicker](third_party/leadspicker/) | Cursor | Integrations | Find B2B prospects in Leadspicker, build prospect lists, and draft outreach sequences without sending them. |
| `jepto` | [Jepto](third_party/jepto/) | Cursor | Integrations | Ask about live Google Ads, GA4, Search Console, Meta Ads, and Google Business Profile data for your Jepto clients. |
| `shortsintel` | [ShortsIntel](third_party/shortsintel/) | Cursor | Integrations | Research short-form video and ads on TikTok, Instagram Reels, YouTube Shorts, and Facebook with ShortsIntel. |
| `italic` | [Italic](third_party/italic/) | Cursor | Integrations | Search, recap, and save your Italic voice notes, and review what your workflows drafted. |
| `evaboot` | [Evaboot](third_party/evaboot/) | Cursor | Integrations | Build LinkedIn Sales Navigator searches, export leads, find and verify emails, and push results to your CRM with Evaboot. |
| `windsor-ai` | [Windsor.ai](third_party/windsor-ai/) | Cursor | Integrations | Report on and manage Google, Meta, TikTok, LinkedIn, and Microsoft ads and Instagram through Windsor.ai. |
| `adplug` | [AdPlug](third_party/adplug/) | Cursor | Integrations | Check Google, LinkedIn, Microsoft, and Meta ad campaigns, flag what needs attention, and make changes you approve with AdPlug. |
| `the-drive-ai` | [The Drive AI](third_party/the-drive-ai/) | Cursor | Integrations | Find, read, and reorganize files across Google Drive, OneDrive, SharePoint, and Dropbox, with changes previewed and undoable. |
| `easypdf` | [easyPDF](third_party/easypdf/) | Cursor | Integrations | Edit, compress, merge, split, translate, and convert PDF files with easyPDF. |
| `keboola` | [Keboola](third_party/keboola/) | Cursor | Integrations | Explore and query your Keboola projects, build SQL transformations and flows, and debug failed jobs. |
| `phare` | [Phare](third_party/phare/) | Cursor | Integrations | Check and manage your Phare uptime monitors, incidents, maintenance windows, and status pages. |
| `grain` | [Grain](third_party/grain/) | Cursor | Integrations | Search your Grain meeting recordings and transcripts for cited answers, follow-ups, and meeting prep. |
| `facturadirecta` | [FacturaDirecta](third_party/facturadirecta/) | Cursor | Integrations | Manage invoicing and accounting for freelancers and small businesses in Spain in your FacturaDirecta account. |
| `ambrook` | [Ambrook](third_party/ambrook/) | Cursor | Integrations | Read your Ambrook transactions, invoices, bills, and financial reports. |
| `insertchat` | [InsertChat](third_party/insertchat/) | Cursor | Integrations | Review the calls and chats your InsertChat AI receptionist and chatbot handled, look up leads, and train your assistant. |
| `zarla` | [Zarla](third_party/zarla/) | Cursor | Integrations | Build, edit, and publish websites hosted by Zarla. |
| `dadan` | [Dadan](third_party/dadan/) | Cursor | Integrations | Record, edit, transcribe, translate, and share videos with Dadan. |
| `contextqa` | [ContextQA](third_party/contextqa/) | Cursor | Integrations | Author, run, and debug ContextQA test cases. |
| `subbly` | [Subbly](third_party/subbly/) | Cursor | Integrations | Manage products, subscriptions, customers, orders, and coupons in your Subbly store. |
| `mailslurp` | [MailSlurp](third_party/mailslurp/) | Cursor | Integrations | Send, receive, and test email and SMS with MailSlurp. |
| `buzzfy` | [Buzzfy](third_party/buzzfy/) | Cursor | Integrations | Audit your Instagram account, find what goes viral in your niche, answer comments and DMs, and schedule posts with Buzzfy. |
| `signal-house` | [Signal House](third_party/signal-house/) | Cursor | Integrations | Send and track business SMS and MMS, manage phone numbers, and register 10DLC brands and campaigns in Signal House. |
| `linqsender` | [LinqSender](third_party/linqsender/) | Cursor | Integrations | Check your LinqSender LinkedIn campaigns, read results and replies, and prepare new campaigns. |
| `submagic` | [Submagic](third_party/submagic/) | Cursor | Integrations | Edit videos with Submagic's AI editor, add captions, cut short clips, and publish to your socials. |
| `creative-claw` | [Creative Claw](third_party/creative-claw/) | Cursor | Integrations | Generate and edit on-brand images, videos, speech, and branded graphics with Creative Claw. |
| `paidsync` | [PaidSync.ai](third_party/paidsync/) | Cursor | Integrations | Manage your Google, Meta, LinkedIn, and TikTok ads with the PaidSync.ai agent. |
| `dealmachine` | [DealMachine](third_party/dealmachine/) | Cursor | Integrations | Search properties, research owners, and build real estate lead lists with DealMachine. |
| `relay` | [Relay](third_party/relay/) | Cursor | Integrations | Read your Relay business banking accounts, balances, transactions, cards, bank statements, contacts, catalog items, and invoices. |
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

## License

MIT
