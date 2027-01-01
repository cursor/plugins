# sk0g

Cursor plugin that connects agents to [sk0g](https://www.sk0g.com) through sk0g's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run free, read-only checks on website security, SEO, AI visibility, links, software packages, CVEs, and WordPress plugins without an account.

## Install

Open Cursor Settings -> Plugins, search for **sk0g**, and click **Install**. Or run:

```
/add-plugin sk0g
```

## MCP

```json
{
  "mcpServers": {
    "sk0g": {
      "type": "http",
      "url": "https://sk0g.com/mcp/grok"
    }
  }
}
```

sk0g is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `scan_website` | Check a public website for malware signs, block list entries, outdated software with known weaknesses, encryption, security headers, and email protection. |
| `check_link` | Check whether a link or message looks like a scam, using address tricks, typical scam phrases in English, and a public list of phishing sites, without opening the link. |
| `check_package` | List known weaknesses and malware for a package from npm, PyPI, Packagist, Maven, Go, RubyGems, NuGet, or crates.io. |
| `explain_cve` | Explain what a known weakness is, how likely an attack is, and whether criminals are using it now. |
| `domain_age` | Show when a domain was registered. |
| `check_ai_skill` | Check an AI skill, prompt, or rules file for hidden orders, commands that send data away, and tricks against an AI, without saving the content. |
| `seo_check` | Score a website's start page out of 100 for search engines, AI assistants, and trust, and show what to repair first. |
| `keyword_difficulty` | Estimate how hard it is to rank for a keyword from the links and on-page quality of the top pages in sk0g's own web search. |
| `ai_bot_access` | Test whether ChatGPT, Claude, Perplexity, Google, and Bing may read a page, based on robots.txt, headers, llms.txt, text without scripts, and firewall blocks. |
| `hidden_spam_check` | Find signs of a hack that shows spam pages only to Google by comparing what a visitor, Google, and someone arriving from a search receive. |
| `read_page` | Return a public web page as clean Markdown without menus and scripts, along with its title, description, and facts. |
| `follow_redirects` | Show every step from an address to its final page, with the status code and time of each, including loops and dead ends. |
| `wordpress_holes` | List known security holes and outdated versions for up to eight WordPress plugins. |
| `trending_now` | Show what people are searching for on Google in one country, or the top technology stories. |
| `my_limits` | Show how many free scans and checks are left today. |

## Docs

- Website: https://www.sk0g.com
- MCP server: https://sk0g.com/mcp/grok

Logo is the sk0g logo provided by sk0g.

## License

MIT
