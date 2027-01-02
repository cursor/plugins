# Utably

Cursor plugin that connects agents to [Utably](https://utably.com) through Utably's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work on your Utably job applications from chat. On every Utably plan, including Free, you can read your career profile, applications, interview rounds and documents.

With Utably's paid Application Boost plan, you can also update your profile, add applications and interviews, and tailor your CV and cover letter for a specific role.

Sign in with your own Utably account.

Terms: https://utably.com/legal/terms-of-service

Privacy: https://utably.com/legal/privacy-policy

## Install

Open Cursor Settings -> Plugins, search for **Utably**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin utably
```

## MCP

```json
{
  "mcpServers": {
    "utably": {
      "type": "http",
      "url": "https://mcp.utably.com/mcp"
    }
  }
}
```

Utably requires OAuth sign-in with a Utably account. Updating your profile, adding applications and interviews, and tailoring documents need Utably's paid Application Boost plan.

## What agents can do

### Applications

| Tool | Description |
| --- | --- |
| `list_applications` | List your job applications in Utably. |
| `get_application` | View one application's status, dates, job text, interview rounds, fit score, preparation checklist, and notes. |
| `create_application` | Create a new job application. |
| `update_application` | Update an application's status, notes, posting URL, or job text. |
| `add_interview_round` | Schedule an interview round on an application. |
| `update_interview_round` | Reschedule or cancel an interview round, or add your notes and summary. |
| `request_evidence_upload` | Get an upload link for filing a file larger than 3 MB on an application. |
| `add_application_evidence` | File a document on an application, such as what was sent, a confirmation, an invitation, or a rejection. |

### Career profile

| Tool | Description |
| --- | --- |
| `get_profile` | View your career profile, including roles, skills, experience, education, and preferences. |
| `update_basics` | Update personal details such as your name, headline, phone, or address. |
| `add_experience` | Add one work experience entry. |
| `add_education` | Add one education entry. |
| `add_skill` | Add one skill, license, or certificate. |
| `add_language` | Add one language with its level, or change the level of one on your profile. |
| `add_publication` | Add a publication such as a book, article, paper, thesis, or report. |
| `add_award` | Add an award or recognition. |
| `add_project_example` | Add a portfolio or project example. |
| `add_reference` | Add a professional reference. |
| `add_career_chapter` | Add a life event that isn't a formal job, such as parental leave, a sabbatical, or volunteering. |
| `update_profile_entry` | Change fields on an existing profile entry. |
| `reorder_profile_entries` | Put the entries of one profile section in a new order. |
| `remove_profile_entry` | Permanently delete one entry from your profile. |

### Documents

| Tool | Description |
| --- | --- |
| `list_documents` | List your master CVs and cover letters and the job versions made from them. |
| `get_document` | Read one document's text blocks and the profile sections it shows. |
| `start_new_master` | Get a link to set up a new document from a template, filled from your profile. |
| `create_job_version` | Copy a master for one application so you can tailor it to the role. |
| `update_document_text` | Change the text of a document's text blocks. |
| `set_document_entries` | Choose which publications, awards, or references one document shows, and their order. |
| `set_document_bullets` | Choose which bullets of one experience entry a document shows, and their order. |

### Document design

| Tool | Description |
| --- | --- |
| `get_design_library` | See the document types, text roles, fonts, and heading styles the Utably editor works with. |
| `update_document_design` | Change a document's accent colour, font, or spacing. |
| `get_document_layout` | Read a document's layout, with every block, section, and shape and its settings. |
| `update_document_layout` | Move, resize, reorder, restyle, add, or remove parts of a document's layout. |
| `get_block_catalogue` | See the block types, design elements, and rules that make up a document layout. |
| `get_document_template` | Get the complete layout of one document as template JSON. |
| `create_master_from_layout` | Create a new master from a complete layout written as JSON. |

### Export and send

| Tool | Description |
| --- | --- |
| `check_document_pages` | Check whether a document fits its pages, without exporting. |
| `export_document_pdf` | Make a PDF of a master or job version. This counts as one export of your plan. |
| `get_document_pdf` | Get a download link for a document's PDF. |
| `save_job_version_as_sent` | Record that you sent a job version and file its PDFs on the application. |
| `get_document_job` | Check the state of a save, layout, or page check job. |

### Help

| Tool | Description |
| --- | --- |
| `get_utably_page` | Get a link to a page in the Utably web app. |

## Docs

- Website: https://utably.com
- MCP server: https://mcp.utably.com/mcp

Logo is the Utably logo from the vendor's plugin submission.

## License

MIT
