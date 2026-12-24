# Compabase

Cursor plugin that connects agents to [Compabase](https://compabase.com) through Compabase's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up 3M+ Polish companies from KRS and CEIDG: financials, owners, tenders, sanctions, and public registers. Built for due diligence, sales research, and KYB in Cursor and Grok.

## Install

Open Cursor Settings -> Plugins, search for **Compabase**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin compabase`.

## MCP

```json
{
  "mcpServers": {
    "compabase": {
      "type": "http",
      "url": "https://compabase.com/api/mcp/connect"
    }
  }
}
```

Compabase supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `request_signup` | Start Compabase account setup for an email. Sends a magic link. After the user clicks it, check_signup with the returned setup_id reports status ready and returns the MCP key au... |
| `check_signup` | Poll a request_signup session. When the user has confirmed email, returns mcp_key once and cursor_mcp_json to write to MCP config. Call every 3 seconds until status is ready, ex... |
| `list_plans` | List Compabase billing plans and limits. No auth required. After sign-up, use upgrade_plan to get a Stripe Checkout URL. |
| `search_companies` | Search and filter Polish KRS companies (spółki). Compabase also holds the full CEIDG/JDG register; this tool does not browse JDG - those without a public contact email are hidde... |
| `get_company` | Get company registry profile and headline financials for one latest filed period (`financials.period_to` / `financial_period_to`): revenue, profit, costs, assets, estimated_valu... |
| `get_financials` | Get full financial statement metrics per fiscal period - all entity_financial_metrics columns. Includes cash_and_equivalents, inventories, receivables, liabilities, equity, cost... |
| `get_company_people` | Get people associated with a company - management board, supervisory board, shareholders, proxies. Returns display names, roles (e.g. "Prezes zarządu"), the date each role start... |
| `count_companies` | Count KRS companies matching given filters. Returns a single number - no company list. Does not count JDG in this tool (full CEIDG is in Compabase; listing is RODO-gated). Spars... |
| `execute_sql` | Execute a read-only SQL SELECT query against the Compabase database. Use when dedicated tools are not enough (aggregations, joins, custom analysis). Returns at most row_limit ro... |
| `get_company_rankings` | Get a company's revenue rank positions within its industry (PKD), region (voivodeship), and all of Poland. Returns rows from company_financial_rankings - one row per scope (pkd_... |
| `get_financial_stats` | Get precomputed aggregate financial statistics for a sector, region, PKD branch, or country. Returns median, p25/p75/p90, winsorized mean, mean, total, n_companies, min/max. Use... |
| `get_company_public_aid` | Get SUDOP public aid / grants for a company - full case list with amounts, grantor, measure, purpose. Keyed by NIP. Identify company by name, KRS, or NIP. |
| `get_company_eu_funds` | Get European Funds (Fundusze Europejskie) projects for a company - official MFiPR lists, EU co-financing, programme and dates. Keyed by NIP. Identify company by name, KRS, or NI... |
| `get_company_procurement` | Get European Commission FTS awards for a company - Horizon, LIFE, Erasmus and other direct/indirect-management grants. Keyed by NIP (VAT). Identify by name, KRS, or NIP. Not coh... |
| `get_company_public_tenders` | Get BZP public procurement data - full awards as contractor and notices as buyer, with award values. Keyed by NIP. Identify company by name, KRS, or NIP. |
| `get_company_energy_licenses` | Get URE energy concessions for a company - full list of electricity, gas, heat, and liquid fuels, with validity dates and pending applications. Keyed by NIP. Identify company by... |
| `get_company_public_contracts` | Get contracts from Poland's Central Register of Contracts (CRU JSFP, Ministry of Finance) where the company is the contractor of a public-sector unit (ministries, municipalities... |
| `get_company_nfz_contracts` | Get contracts between the company (as a healthcare provider) and Poland's National Health Fund (NFZ) - value of NFZ contracts in the latest year and every year since 2008, types... |
| `get_company_group` | Get the corporate group of a Polish company from the global LEI register (GLEIF), supplemented with foreign corporate shareholders from KRS matched to it: direct parent and ulti... |
| `get_company_nfz_queues` | Get NFZ (National Health Fund) waiting lists of a healthcare provider - every NFZ-funded service (specialist clinics, diagnostics such as MRI/CT, procedures, rehabilitation, hos... |
| `get_company_trademarks` | Get Polish Patent Office (UPRP) trademarks owned or applied for by the company - mark name, application number, Nice classes, status (protected / pending / expired / refused), f... |
| `get_company_corporate_tax` | Get corporate income tax (CIT) return data published by the Polish Ministry of Finance for the largest taxpayers (revenue above EUR 50 million), tax capital groups and real esta... |
| `get_company_agricultural_payments` | Get EU Common Agricultural Policy (CAP) payments received by a company, cooperative or producer group from the official beneficiary list of the Polish Ministry of Agriculture /... |
| `get_company_purchase_inquiries` | Get requests for quotation the company published as a buyer in the Polish EU-funds competitiveness database (Baza Konkurencyjności) over the last two years - what it is buying,... |
| `get_company_bonds` | Get bonds of the company currently listed on Catalyst (GPW and BondSpot debt market): bond code, series, ISIN, market, outstanding value in trading and currency, nominal value,... |
| `get_company_emissions` | CO2 emissions of the company's installations (and aircraft/maritime operators) in the EU Emissions Trading System: installation, activity, permit, verified emissions and free al... |
| `get_company_medicinal_products` | Medicinal products (human and veterinary) authorised in Poland where the company is the marketing authorisation holder or a Polish manufacturer/importer: name, substance, streng... |
| `get_company_food_products` | Food supplements, fortified foods and foods for special purposes the company notified to the Chief Sanitary Inspectorate (GIS): count by category and product list. Keyed by NIP.... |
| `get_company_industrial_designs` | Polish industrial designs (UPRP) held by the company: product, registration number, Locarno class, filing/registration date, protection end and status, co-owners, image link. Ke... |
| `get_company_aeo` | Authorised Economic Operator (AEO) status of the company: AEOC / AEOS / AEOF, effective date, issuing customs office. Signals regular export/import. Keyed by NIP. Identify by na... |
| `get_company_geological_concessions` | Geological concessions held by the company (Minister of Climate and Environment): oil and gas exploration/production, coal-bed methane, underground storage, thermal waters - num... |
| `get_company_energy_auctions` | Energy auctions won by the company (URE): renewable energy (AZ/AD), cogeneration premium, offshore wind and capacity market contracts - auction, date, capacity obligation in MW,... |
| `get_company_investment_support` | Polish Investment Zone support decisions (CIT/PIT exemption for new investments) granted to the company: decision number, zone, date, maximum public aid in PLN. Keyed by NIP. Id... |
| `get_company_state_ownership` | Whether the State Treasury is a shareholder of the company: share in % (when known) and who exercises the shareholder rights (ministry, government plenipotentiary, ARP etc.). Ke... |
| `get_company_current_reports` | Get current reports (ESPI and EBI) published by a company listed on GPW or NewConnect in the last two years: publication date and time, kind (ESPI or EBI), report title in Polis... |
| `get_company_patents` | Get Polish patents (inventions) and utility models held or applied for by the company at the Patent Office of the Republic of Poland (UPRP): title in Polish and English, type, s... |
| `get_company_product_recalls` | Get product recalls and safety actions involving the company: decisions of the Polish Chief Pharmaceutical Inspector (GIF) on medicinal products where the company is the marketi... |
| `get_company_healthcare` | Get the company's entry in the Polish register of healthcare providers (RPWDL): for medical entities the facilities it runs (hospital / inpatient / outpatient, address, contact,... |
| `get_company_telecom_register` | Get the company's entry in the Polish register of telecommunications undertakings kept by the Office of Electronic Communications (UKE): register number, entry and removal date,... |
| `get_company_penalties` | Administrative fines imposed on the company by the Polish Financial Supervision Authority (KNF) the President of the Personal Data Protection Office (UODO), the President of the... |
| `get_company_building_permits` | Building permits in which the company is the investor, from the Polish central register of building permit applications and decisions (RWDZ, GUNB), since 2016: decision date, pr... |
| `get_company_grant_applications` | Applications for EU-funds and KPO (Recovery Plan) grants filed by the company, taken from the published results lists of calls (FENG, FENX, FERS, KPO and others): application nu... |
| `get_company_public_benefit` | Get public benefit organisation (OPP) status of a foundation or association - whether it is on the NIW list eligible for 1.5% of personal income tax, and the amounts it received... |
| `get_company_news` | Get news the company published on its own website (and on Compabase): title, link, publication date and short description, newest first. Identify company by name, KRS, or NIP (s... |
| `get_company_financial_documents` | Get the list of documents the company filed to the KRS Financial Documents Repository (RDF): document kind, period and format (XML or PDF), newest first. Figures extracted from... |
| `get_company_market_environment` | Get the market environment of the company's industry (NAICS classification, else PKD 2007 class): a one-sentence summary (favourable / unfavourable / mixed / stable) and up to 4... |
| `get_niche_overview` | Get an overview of a market niche (NAICS 6-digit, Compabase AI classification of what companies actually do): market size by year (sum of revenue and EBITDA from KRS financial s... |
| `get_company_rail_punctuality` | Get train punctuality of a Polish passenger rail carrier from PKP PLK open rail data: number of runs, share on time (arrival at the final station under 6 minutes late), average... |
| `get_company_facilities` | Get the places of business of a company: plants, warehouses, shops and depots registered in BDO plus branches listed on its website (business_sites: name, address, town, voivode... |
| `get_company_competition_decisions` | Get decisions of the President of UOKiK (Polish Office of Competition and Consumer Protection) where the company is a party - decision number, date, area (merger control, collec... |
| `get_company_media_mentions` | Get articles about the company in Polish news media - more than 4,000 national, business, trade and local news sites monitored every 15 minutes (archive from January 2026). Only... |
| `get_company_housing_prices` | Get residential developments of a property developer with asking prices from the mandatory daily price reports on dane.gov.pl - number of priced flats/houses, price per m² (min... |
| `get_company_procurement_disputes` | Get National Appeal Chamber (Krajowa Izba Odwoławcza, KIO) rulings in public procurement disputes involving the company - as appellant (with upheld / dismissed / discontinued /... |
| `get_company_waste_registry` | Get BDO waste and packaging register data - registration number, EUP site count, activity flags, and headquarters decisions with issue and validity dates. Keyed by NIP. Identify... |
| `get_company_transport_licenses` | Get road transport licences from the KREPTD register (GITD) - EU community licences (goods over / up to 3.5 t, passengers) and national road carrier permits with number, status... |
| `get_company_stock_market` | Get Warsaw Stock Exchange listing for a company - ticker, ISIN, market (GPW main / NewConnect / GlobalConnect), last close and change, market cap, shares outstanding, TTM EPS, T... |
| `get_company_eu_tenders` | Get TED EU-threshold public procurement - full awards as contractor and notices as buyer. Keyed by NIP. Identify company by name, KRS, or NIP. |
| `get_company_court_gazette` | Get Court and Commercial Gazette (MSiG) notices for one company. Matched by KRS or NIP (creditor calls, dissolution, mergers, liquidation). |
| `get_company_sanctions` | Sanctions and PEP screening for one company. entries[] with kind=entity: the company itself on a sanctions list (MSWiA, EU, US, UK, World Bank), matched by KRS, NIP or REGON, wi... |
| `get_company_debt_registry` | Get KRZ insolvency / restructuring proceedings. KRS companies via company_krz; sole proprietors via CEIDG KRZ by NIP. |
| `get_company_financial_supervision` | KNF register (Polish Financial Supervision Authority): licences and entries of a financial company - banks, payment / e-money institutions, investment firms, insurers, lending i... |
| `get_company_website_facts` | Facts read from the company's own website: opening hours (per weekday), branches/locations with addresses, offer (CPV divisions plus short product/service names in PL/EN/DE), ce... |
| `get_company_procurement_counterparties` | Public procurement counterparties of a company from BZP, TED and CRU: the buyers it most often wins contracts from, the contractors it most often awards contracts to, and its co... |
| `get_company_filing_timeliness` | Financial statement filing timeliness from KRS register entries (date each annual statement was filed) and the Financial Document Repository: for each recent financial year the... |
| `get_company_secured_liabilities` | Secured liabilities from the latest financial-statement notes (period ending 2025+): mortgages (hipoteki), registered / financial pledges (zastawy), transfers of ownership, assi... |
| `get_company_real_estate` | Company real estate from the latest financial statement (period ending 2025+): land incl. perpetual usufruct, buildings and premises, investment property (book values in PLN/EUR... |
| `get_company_beneficiaries` | Get CRBR beneficial owners for a KRS company. All names are returned (same as zarząd / wspólnicy). PESEL is never included (birth_year only). JDG are not in CRBR. `beneficiaries... |
| `get_company_articles` | Get full text of the company's articles of association or statute (umowa spółki / statut) from RAR (Repozytorium Akt Rejestrowych). Use when the user asks about: share transfer... |
| `get_usage` | Get current billing period usage and remaining quota - api_requests (shared by the REST API and MCP data tools), export_companies, ask_ai_credits, watchlist_companies. Includes... |
| `get_plan` | Get the user's active billing plan details - plan name, price, status, limits, prepaid credit balance, and billing period reset date. |
| `list_watchlist` | List companies on the user's watchlist with company data (name, KRS, NIP, revenue, city). Supports pagination via limit/offset. |
| `list_my_lists` | Lists of the signed-in user's companies (tab „Listy”): every company export from /companies and every data set delivered by Compabase is saved as a list. Returns list_id, name (... |
| `get_my_list_companies` | Companies on one of the user's lists (list_id from list_my_lists): name, KRS/NIP, KRS or JDG, city, region, niche, revenue, net profit, e-mail, website, phone. Paging with limit... |
| `add_to_watchlist` | Add a company to the user's watchlist. Identify by KRS (10-digit) or NIP (10-digit). Supports both KRS companies and CEIDG sole proprietorships (via NIP). |
| `remove_from_watchlist` | Remove a company from the user's watchlist. Identify by KRS or NIP. |
| `list_api_keys` | List all active REST API keys (cb_…) for the user's account. Returns id, name, key_prefix, created_at, last_used_at. |
| `create_api_key` | Create a new REST API key (cb_…). The raw key is returned once and cannot be retrieved later. |
| `delete_api_key` | Revoke (deactivate) a REST API key by its ID. The key stops working immediately. |
| `list_mcp_keys` | List all active MCP keys (mcpk_…) for the user's account. Returns id, name, key_prefix, created_at, last_used_at. |
| `create_mcp_key` | Create a new MCP key (mcpk_…). The raw key is returned once and cannot be retrieved later. |
| `delete_mcp_key` | Revoke (deactivate) an MCP key by its ID. Cannot revoke the key currently in use. The key stops working immediately. |
| `export_companies` | Bulk file export of companies matching filters (CSV / XLSX / JSON). Up to 500 rows per call. Default `fields=contacts_only`: name, NIP, KRS, city, email, phone, website - small... |
| `upgrade_plan` | Create a Stripe Checkout session for a plan upgrade. Shows current plan and available upgrades. Pass plan_id ('pro' or 'scale') to get a checkout_url on checkout.stripe.com - th... |
| `set_webhook_url` | Configure, view, or remove webhook for watchlist event notifications. Events (default: all, one per data source): watchlist.company_changed, watchlist.contact_changed, watchlist... |
| `get_byok_keys` | List configured Bring-Your-Own-Key (BYOK) provider keys status. Shows which providers (openai, claude, gemini) have keys configured, with prefix and last-used date. Never return... |
| `set_byok_key` | Add or update a BYOK provider API key. Key is encrypted at rest (AES-256-GCM). Requires paid plan (Pro+). Providers: openai (sk-…), claude (sk-ant-…), gemini (AIza… or AQ.…). |
| `delete_byok_key` | Remove a configured BYOK provider key. After removal, the platform falls back to its own model access. |
| `add_watchlist_batch` | Add multiple companies to watchlist in one call. Provide an array of KRS/NIP identifiers (max 500). Resolves identifiers to companies, skips duplicates, respects plan limits. |
| `set_notification_preferences` | Get or update email notification preferences for watchlist changes. When email_notifications=true, you will receive an email whenever a watched company's data changes (registry... |

## Docs

- Website: https://compabase.com
- MCP server URL: https://compabase.com/api/mcp/connect

Logo is the Compabase logo from the vendor's plugin submission.

## License

MIT
