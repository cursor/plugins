# ToneClone

Cursor plugin that connects agents to [ToneClone](https://toneclone.ai) through ToneClone's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Spend less time rewriting AI. Draft emails, LinkedIn posts, newsletters, and blog posts in your own voice. Train ToneClone on anything you've written. Give it a rough idea or rewrite an existing draft to match your writing style, tone, and vocabulary.

## Install

Open Cursor Settings -> Plugins, search for **ToneClone**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin toneclone`.

## MCP

```json
{
  "mcpServers": {
    "toneclone": {
      "type": "http",
      "url": "https://mcp.toneclone.ai/mcp"
    }
  }
}
```

ToneClone uses OAuth, so there is no client ID or API key to configure. Each person signs in with their own ToneClone account.

## What agents can do

### Writing & Rewriting

| Tool | Description |
| --- | --- |
| `toneclone_write` | Draft new content in a selected persona's voice |
| `toneclone_rewrite` | Rewrite an existing draft to match a persona's voice |
| `toneclone_humanize_text` | Humanize text to match natural style |
| `toneclone_prime` | Prime a writing session with voice context |
| `toneclone_get_editorial_feedback` | Get editorial feedback on a draft |
| `toneclone_list_editorial_feedback_history` | List editorial feedback history |
| `toneclone_create_review_link` | Create a shareable review link |

### Personas & Training Samples

| Tool | Description |
| --- | --- |
| `toneclone_list_personas` | List voice personas |
| `toneclone_get_persona` | Get details for a persona |
| `toneclone_create_persona` | Create a new voice persona |
| `toneclone_update_persona` | Update an existing persona |
| `toneclone_list_training_samples` | List training samples |
| `toneclone_add_training_sample` | Add a single training sample |
| `toneclone_add_training_samples` | Add multiple training samples |
| `toneclone_suggest_training_sample` | Suggest a training sample |

### Knowledge Cards

| Tool | Description |
| --- | --- |
| `toneclone_list_knowledge_cards` | List knowledge cards |
| `toneclone_get_knowledge_card` | Get a knowledge card |
| `toneclone_create_knowledge_card` | Create a knowledge card |
| `toneclone_create_knowledge_card_from_file` | Create a knowledge card from a file |
| `toneclone_create_knowledge_card_from_url` | Create a knowledge card from a URL |
| `toneclone_update_knowledge_card` | Update a knowledge card |
| `toneclone_list_knowledge_card_sources` | List sources for knowledge cards |
| `toneclone_suggest_knowledge_card` | Suggest a knowledge card |

### Style Guard Rules & Recipes

| Tool | Description |
| --- | --- |
| `toneclone_list_style_guard_rules` | List style guard rules |
| `toneclone_add_style_guard_rule` | Add a style guard rule |
| `toneclone_update_style_guard_rule` | Update a style guard rule |
| `toneclone_delete_style_guard_rule` | Delete a style guard rule |
| `toneclone_preview_style_guard_bundle` | Preview a style guard bundle |
| `toneclone_apply_style_guard_bundle` | Apply a style guard bundle |
| `toneclone_remove_style_guard_bundle` | Remove a style guard bundle |
| `toneclone_list_recipes` | List writing recipes |
| `toneclone_create_recipe` | Create a writing recipe |
| `toneclone_update_recipe` | Update a writing recipe |
| `toneclone_suggest_recipes` | Suggest writing recipes |

### Account & Quota

| Tool | Description |
| --- | --- |
| `toneclone_check_quota` | Check current plan usage and remaining draft quota |

## Docs

- Website: https://toneclone.ai
- MCP server: `https://mcp.toneclone.ai/mcp`

Logo is the ToneClone logo from the vendor's plugin submission.

## License

MIT
