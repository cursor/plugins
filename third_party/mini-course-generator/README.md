# Mini Course Generator

Cursor plugin that connects agents to [Mini Course Generator](https://minicoursegenerator.com) through Mini Course Generator's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build, edit, publish, and manage interactive courses directly from your AI assistant. Connect your Mini Course Generator workspace via OAuth to turn a prompt, document, or topic into structured courses with lessons, quizzes, interactive blocks (flip cards, hotspots, accordions), landing pages, and SCORM-ready exports - plus track learner analytics.

## Install

Open Cursor Settings -> Plugins, search for **Mini Course Generator**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin mini-course-generator`.

## MCP

```json
{
  "mcpServers": {
    "mini-course-generator": {
      "type": "http",
      "url": "https://mcp.minicoursegenerator.com/mcp"
    }
  }
}
```

Mini Course Generator supports OAuth 2.1 with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Mini Course Generator workspace.

## What agents can do

### Account & Authoring

| Tool | What it does |
| --- | --- |
| `whoami` | Return signed-in user, email, workspace, and scopes. |
| `get_content_format` | Return the Mini Course Generator authoring guide. |

### Courses

| Tool | What it does |
| --- | --- |
| `course_list` | List courses in the workspace. |
| `course_get` | Get details of a course. |
| `course_access_get` | Get course access settings. |
| `course_analytics` | Get learner analytics for a course. |
| `course_learners` | List learners enrolled in a course. |
| `course_finishers` | List learners who finished a course. |
| `course_create` | Create a new course. |
| `course_push` | Create a course from YAML. |
| `course_update` | Update a course. |
| `course_theme` | Update a course theme. |
| `course_move` | Move a course. |
| `course_learning_paths_set` | Assign a course to learning paths. |
| `course_access_update` | Update course access settings. |
| `course_publish` | Publish a course. |
| `course_unpublish` | Unpublish a course. |
| `course_delete` | Delete a course. |
| `course_learner_add` | Add a learner to a course. |
| `course_learner_remove` | Remove a learner from a course. |
| `course_learner_invite` | Invite a learner to a course. |

### Learning Paths

| Tool | What it does |
| --- | --- |
| `learning_path_list` | List learning paths in the workspace. |
| `learning_path_access_get` | Get learning path access settings. |
| `learning_path_analytics` | Get analytics for a learning path. |
| `learning_path_learners` | List learners in a learning path. |
| `learning_path_finishers` | List learners who completed a learning path. |
| `learning_path_create` | Create a learning path. |
| `learning_path_update` | Update a learning path. |
| `learning_path_access_update` | Update learning path access settings. |
| `learning_path_add_certificate` | Add a certificate to a learning path. |
| `learning_path_learner_add` | Add a learner to a learning path. |
| `learning_path_learner_remove` | Remove a learner from a learning path. |
| `learning_path_learner_invite` | Invite a learner to a learning path. |

### Sections, Pages & Media

| Tool | What it does |
| --- | --- |
| `section_create` | Create a course section. |
| `section_delete` | Delete a course section. |
| `page_get` | Get a course page. |
| `page_create` | Create a course page. |
| `page_update` | Update a course page. |
| `page_move` | Move a course page. |
| `page_publish` | Publish a course page. |
| `page_delete` | Delete a course page. |
| `page_discard_changes` | Discard unpublished changes on a page. |
| `page_selections` | Inspect page selections. |
| `media_upload_url` | Issue temporary signed upload and download links. |
| `image_upload` | Upload an image asset. |
| `audio_upload` | Upload an audio asset. |
| `scorm_upload` | Upload a SCORM package. |
| `scorm_replace` | Replace a SCORM package. |
| `scorm_delete` | Delete a SCORM package. |

### Learners, Groups & Tags

| Tool | What it does |
| --- | --- |
| `learner_list` | List learners in the workspace. |
| `learner_get` | Get details of a learner. |
| `learner_group_list` | List learner groups. |
| `learner_tag_list` | List learner tags. |
| `learners_add` | Add learners to the workspace. |
| `learner_remove` | Remove a learner from the workspace. |

## Docs

- Website: https://minicoursegenerator.com
- MCP server: `https://mcp.minicoursegenerator.com/mcp`

Logo is the Mini Course Generator logo from the vendor's plugin submission.

## License

MIT
