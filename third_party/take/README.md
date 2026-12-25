# Take

Cursor plugin that connects agents to [Take](https://aivideoeditor.co) through Take's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Edit videos by their words. Upload a recording or give a link to one: Take hears it, cuts the retakes, ums and long pauses, and makes the video. Then ask for changes: take a sentence out, add captions, titles or music, make it 9:16, or cut shorts from a long video. Save an MP4 up to 4K, or share it as a page people can watch and comment on. Any cut can be opened again; deleting a file or a video is for good. Take edits what you recorded and doesn't generate footage, music or voices. You sign in with a paid Take plan.

## Install

In Cursor, open **Settings -> Plugins**, search for **Take**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin take
```

## MCP

```json
{
  "mcpServers": {
    "take": {
      "type": "http",
      "url": "https://aivideoeditor.co/mcp"
    }
  }
}
```

Take supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Take account.

## What agents can do

### Library & Discovery

| Tool | Description |
| --- | --- |
| `list` | List what is in your Take library |
| `get` | Get the details of one item in your library |
| `get_account` | Read your Take account details |
| `get_catalog` | Read the catalog of options available when making a video |
| `find_videos` | Find videos in your library |
| `find_moments` | Find moments in your recordings |
| `find_pieces` | Find pieces to use in a video |
| `read_video` | Read a video as text |
| `look_at_video` | Look at the picture in a video |
| `show_video` | Show a video in the conversation |
| `show_pieces` | Show pieces in the conversation |
| `open_editor` | Open a video in the Take editor |
| `open_take` | Open Take |

### Recordings & Uploads

| Tool | Description |
| --- | --- |
| `start_upload` | Start uploading a recording |
| `ask_for_recording` | Ask you for a recording to work from |
| `hear_recording` | Have Take hear a recording so it can be edited by its words |
| `add_file` | Add a file to Take |
| `add_footage` | Add footage to a video |
| `add_pieces` | Add pieces to a video |

### Video Creation & Editing

| Tool | Description |
| --- | --- |
| `make_video` | Make a video from a recording |
| `make_short` | Cut a short from a longer video |
| `make_batch` | Make several videos in one batch |
| `edit_video` | Change a video, such as its cuts, captions, titles, music, or shape |
| `save_changes` | Save changes to a video |
| `save_script` | Save a script |
| `mark_comments` | Mark comments left on a video |
| `rename_video` | Rename a video |
| `duplicate_video` | Make a copy of a video |
| `undo` | Undo the last change |
| `redo` | Redo the last undone change |
| `restore_version` | Open an earlier cut of a video again |
| `delete` | Permanently delete a file or a video |

### Export & Sharing

| Tool | Description |
| --- | --- |
| `export_video` | Export a video as an MP4, up to 4K |
| `cancel_export` | Cancel an export in progress |
| `share_video` | Share a video as a page people can watch and comment on |

## Docs

- Website: https://aivideoeditor.co
- MCP Server URL: https://aivideoeditor.co/mcp

Logo is the Take logo from the vendor's plugin submission.

## License

MIT
