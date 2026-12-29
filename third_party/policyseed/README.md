# Policyseed

Cursor plugin that connects agents to [Policyseed](https://policyseed.io) through Policyseed's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up and check security answers for software vendors. Draft answers to a customer's security questionnaire (SOC 2, HECVAT, CAIQ), 22 SOC 2 policy templates, a live look at a domain, a check of a DPA, BAA or DORA contract, vendor risk facts such as SOC 2 reports and subprocessors, and what large customers ask of vendors. Read-only, no account. The drafts describe the templates and are true for a company only if it has adopted them.

## Install

In Cursor Settings -> Plugins, search for Policyseed, click Install, and complete any sign-in prompt.

Or run `/add-plugin policyseed`.

## MCP

```json
{
  "mcpServers": {
    "policyseed": {
      "type": "http",
      "url": "https://policyseed.io/mcp"
    }
  }
}
```

Policyseed is a public, read-only MCP server with no account or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `policyseed_find_answers` | Finds draft answers to security questions from customers: vendor security questionnaires, RFPs, DDQs and supplier forms. For each question it returns the closest answers from a library of 157 common questions and the closest statements from 22 SOC 2 policy templates, with section numbers and SOC 2 criteria. The search compares words. |
| `policyseed_list_policies` | Lists the 22 SOC 2 policy templates with what each one covers, the SOC 2 criteria it addresses and its page. |
| `policyseed_get_policy` | Returns the full text of one SOC 2 policy template in Markdown, with purpose, scope, roles, numbered statements, procedures, exceptions and review. The company facts that are given are filled in. The rest are placeholders in square brackets or assumptions listed above the text. |
| `policyseed_get_platform_review` | Returns what a platform asks app developers about data protection, in our own words with every number kept: Amazon (restricted roles of the Selling Partner API), Meta (Data Protection Assessment), Shopify (protected customer data), Zoom (documents for its app security review) or Plaid (security questionnaire, by topic). Or what a customer needs from a vendor: Microsoft (its SSPA supplier program), JPMorganChase (its Minimum Control Requirements for suppliers, edition of December 2026), a New York school district or BOCES (Education Law 2-d: the data security and privacy plan), or the auditor of a large customer (California's CCPA cybersecurity audit, first audit period from January 1, 2027). Without items it lists everything that is asked. With up to 5 item ids it adds the evidence to keep ready, the policy statements that address each item, and what a normal policy leaves out. |
| `policyseed_get_questionnaire_guide` | Returns the outline of a standard security questionnaire: HECVAT 4 (colleges and universities), CAIQ v4 (Cloud Security Alliance, STAR Level 1) or VDA ISA (car industry, for a TISAX label). For each part it gives the policies that hold the answers and the facts a policy does not state, and for HECVAT and CAIQ the number of questions. For HECVAT it leaves out the parts that do not apply to the product. The questions themselves are copyrighted and are not included. |
| `policyseed_get_vendor_report` | Returns how to get a vendor's SOC 2 report and what the vendor says about it on its own pages, with links: report types, period, criteria, audit firm and bridge letters where stated. Covers AWS, Google Cloud, Microsoft Azure, Stripe, Cloudflare, Supabase, Vercel, Datadog, Slack, GitHub, OpenAI, Anthropic, Atlassian, GitLab, Heroku, 1Password, Sentry, Microsoft 365, Google Workspace, MongoDB Atlas, HubSpot, PagerDuty, Linear, Netlify, Notion, Auth0, Twilio, Snowflake, Zoom, Clerk, JumpCloud, Okta. For 129 more software vendors it returns in short whether they name a report and how soon their public agreement promises notice of an incident, and for any other how to ask. |
| `policyseed_get_control` | Explains one SOC 2 criterion (Security, Availability or Confidentiality) or one ISO/IEC 27001:2022 Annex A control in plain words, with the policy templates that address it. For SOC 2 it adds examples of evidence, how auditors usually test it, and its number in the AICPA's draft criteria for 2027. |
| `policyseed_check_agreement` | Searches the text of an agreement between a software vendor and its customer for the points that a law asks for, and returns which points are not found, which need a look and which are found, each with its article and what it says, and wording that goes beyond the law. Kinds: a data processing agreement (GDPR, California's CCPA, 23 other US states), a HIPAA business associate agreement, a contract with an EU financial company (DORA), and the terms of a cloud service with EU customers (switching under the EU Data Act). Fixed rules compare words; no AI reads the text, and it is not stored. Not legal advice. |
| `policyseed_compare_dpa_terms` | Returns what 71 software companies promise in the data processing agreements on their websites: hours until they tell a customer about a data breach, days of notice before a new subprocessor, time to object to one, days until data is deleted after the end, and notice of a customer's audit. With a customer's number it counts how many promise as much. With a company it returns that company's terms. Each number comes with the sentence of the agreement and a link. The sample is not random, and signed contracts can differ. Not legal advice. |
| `policyseed_compare_supplier_demands` | Returns what 36 organizations, among them Barclays, Cisco, Citi and Visa, demand from their suppliers in the security requirements they publish: hours until an incident is reported, time to fix a critical vulnerability, penetration tests, access of people who leave, logs, access reviews, a SOC 2 report or ISO 27001 certificate, multi-factor authentication, background checks, and AI training on their data. With a customer's number it counts how many ask for as much. With an organization it returns what that one asks for. Each demand comes with a short quote and a link to the document. The sample is not random, and signed contracts can differ. Not legal advice. |
| `policyseed_list_requirements` | Lists security, privacy, AI and accessibility requirements with a start date from late 2026 on that reach software vendors, directly or through their customers: the date, who it applies to, what it asks, what customers ask a vendor about it, and the source. It covers the US, the EU, the UK, Australia and India, and says when the sources were read. Drafts without a date are listed at the end. |
| `policyseed_list_changes` | Lists what changed in the public statements of 161 software vendors about their SOC 2 reports, data agreements, subprocessors and use of customer data for AI, and in the security requirements that 36 large organizations publish for their suppliers. Each change has the wording before and after, the day it was seen, the source, and what follows for a customer of that vendor. Statements are looked for once a week. The list began in November 2026 and is short. Outages and security incidents are not on it. |
| `policyseed_find_fourth_parties` | Looks through the public subprocessor lists of 111 software vendors, read in advance. With a supplier (for example "OpenAI" or "Snowflake") it returns the vendors that name it, with a link to each list and a message to send to them after an incident. Without one it returns the suppliers that the given vendors share. The lists are the vendors' own statements on the day they were read, and only well-known suppliers are looked for. |
| `policyseed_check_domain` | Looks at a company's domain from outside, now, and returns what a customer's scanner can see: accepted TLS versions, certificates, HSTS, unencrypted access, SPF, DKIM, DMARC, security.txt, protective headers, CAA and DNSSEC. Each point comes with its state and how to fix it, followed by answers to common questionnaire questions that rest on the check, and a link to a page that repeats the check when it is opened. The check makes ordinary connections to the public website and reads public DNS. It takes a few seconds. No score, no login, no test for vulnerabilities. |
| `policyseed_check_answers` | Reads finished answers to a security questionnaire and returns what does not fit: with the company's domain as it is seen from outside now (TLS, HSTS, DMARC, security.txt, if a domain is given), between two answers, dates that have passed, standards that were replaced, text left over from a draft, and wording that reviewers question. Each remark comes with the reason and what to do. It also returns a sentence for answers that fit what is seen from outside, and how the numbers in the answers compare with public agreements and published supplier requirements. Fixed rules, no language model. The answers are read for the reply and not stored. |

## Docs

- Website: https://policyseed.io
- MCP server (policyseed): https://policyseed.io/mcp

Logo is the Policyseed logo from the vendor's plugin submission.

## License

MIT
