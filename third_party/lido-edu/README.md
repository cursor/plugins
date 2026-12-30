# LIDO EDU

Cursor plugin that connects agents to [LIDO EDU](https://china.lidoedu.com) through LIDO EDU's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

LIDO EDU · Study in China answers questions about studying in China from checked facts. Ask about tuition, deadlines, entry requirements and scholarships at 42 Chinese universities, find spring 2027 Chinese language programmes, or check a student's age, HSK, CSCA and budget against bachelor's routes. Answers link to official sources. If something is not covered, it says so. Read-only and free, no sign-in. Works in English, Indonesian and Chinese. Visa steps and embassy scholarships are checked for applicants from Indonesia only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **LIDO EDU**.
3. Click **Install**.

Or run `/add-plugin lido-edu` in chat.

## MCP

```json
{
  "mcpServers": {
    "lido-edu": {
      "type": "http",
      "url": "https://china.lidoedu.com/mcp?src=grok"
    }
  }
}
```

LIDO EDU's MCP server is public and read-only, so no sign-in, client ID, or API key is required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_programmes` | Lists the programmes LIDO EDU has checked (now: spring 2027 Chinese language programmes at a few universities; for degree programmes use check_routes), sorted into can_apply_now / check_first / not_a_fit_now for the student. Give age for a firm answer. Every value comes from the university's official page. |
| `get_programme` | Full checked details of one programme: deadline, tuition, application fee, age rule, term dates, documents, how to apply, contact, each with its official source and checked date. |
| `search_answers` | Searches LIDO EDU's checked answers to common questions from students and families about studying in China (some answers cover applicants from Indonesia only): scholarships, CSCA, HSK, studying without HSK, sending money, documents and more. Returns up to 5 answers with what is not confirmed yet, the next step and official sources. With no match it lists every question. |
| `get_university_facts` | Checked facts about one Chinese university: tuition and fees, deadlines, entry requirements, documents, programmes and scholarships, each with its intake year and official source. Without a university it lists every university covered. |
| `list_deadlines` | Upcoming application deadlines (and CSCA dates) that LIDO EDU has checked, soonest first, with days left by Beijing date and the official source. Filter by study level or university. |
| `get_topic_facts` | Checked facts that belong to no single university: scholarship schemes (Chinese Government Scholarship, provincial and city scholarships), the CSCA and HSK exams, China and Indonesia rules (nationality, visa, documents), and city living costs. Each fact has its intake year and official source. With no filter it lists what is covered. |
| `check_routes` | Checks one student's conditions (intake year, birth date, HSK, English test, CSCA subjects, yearly budget) against the degree routes LIDO EDU holds checked facts for (bachelor's programmes at several Chinese universities). Same rules as the route check page on china.lidoedu.com. Each route gets a result per dimension (programme, language, cost, intake year, other conditions), with the checked facts behind it. With no student details it lists the routes. A first screen only: it never judges admission chances. |
| `search_site` | Searches every page, article and checked fact on china.lidoedu.com, the same index as the site's own search. Returns titles, short text and links. Use it for topics the other tools do not cover, such as visas, residence permits, cities, tuition overviews or articles. |

## Docs

- Website: https://china.lidoedu.com
- Server URL: https://china.lidoedu.com/mcp?src=grok

Logo is the LIDO EDU logo from the vendor's plugin submission.

## License

MIT
