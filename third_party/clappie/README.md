# Clappie

Cursor plugin that connects agents to [Clappie](https://getclappie.com) through Clappie's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Clappie is a teleprompter app for iPhone and Android. Ask Grok for a script and it lands in the app split into scenes, with the lines to say and the shot notes, ready to read next to the front camera. Before a take you can share one still of a scene with Grok for 10 minutes; Grok compares the shot with the notes and can suggest a change, which you accept or ignore in the app. Clappie generates no images, video or audio, strips location data from the still and deletes it within 5 minutes after the share ends. Sign in with your email; a new email gets an account.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Clappie** and click Install.
3. Complete the Clappie sign-in prompt.

Or run `/add-plugin clappie`.

## MCP

```json
{
  "mcpServers": {
    "clappie": {
      "type": "http",
      "url": "https://getclappie.com/mcp"
    }
  }
}
```

Clappie supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Clappie account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Scripts | List the user's teleprompter scripts, read one with its scenes, spoken lines and shot notes, and save a new script or a new revision to the Clappie app. | `list_scripts`, `get_script`, `save_script` |
| Scene review | See the still the creator shared from their phone for one scene, and suggest a new version of that scene for the creator to accept or ignore in the app. | `get_scene_frame`, `propose_revision` |

## Docs

- Website: https://getclappie.com
- Server URL: https://getclappie.com/mcp

Logo is the Clappie logo from the vendor's plugin submission.

## License

MIT
