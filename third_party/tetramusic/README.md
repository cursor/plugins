# TETRAMUSIC

Cursor plugin that connects agents to [TETRAMUSIC](https://tetramusic.ai) through TETRAMUSIC's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Describe a song and get editable MIDI tracks with instruments, effects and a mix. Play it in your browser, then change anything by chat or by hand.

## Install

Open Cursor Settings -> Plugins, search for **TETRAMUSIC**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin tetramusic
```

## MCP

```json
{
  "mcpServers": {
    "tetramusic": {
      "type": "http",
      "url": "https://tetramusic.ai/mcp"
    }
  }
}
```

TETRAMUSIC requires OAuth sign-in with a TETRAMUSIC account.

## What agents can do

### Projects and songs

| Tool | Description |
| --- | --- |
| `create_song` | Generate MIDI from chosen settings and add it to a project, or start a new one. |
| `list_generator_options` | List the keys, scales, meters, chord templates, progressions, rhythms, beats, roles, and textures a song can be made from. |
| `list_projects` | List your saved projects and which workstations are connected. |
| `new_project` | Start an empty project. |
| `open_project` | Open a saved project. |
| `save_project` | Save the open project. |
| `save_project_copy` | Save a copy of the open project under a new name. |
| `close_project` | Close the open project. |
| `export_song` | Export the open song as WAV, MP3, MIDI, or a .tetra project file. |
| `share_project` | Create or change the public link to a saved project. |
| `stop_sharing` | Turn off a project's public link. |
| `get_metadata` | Get a song's title, length, base tempo, meter and key, track and bus counts, and saved and sharing status. |
| `update_metadata` | Change the title of a saved project. |
| `update_song` | Change the tempo, meter, or key the song starts with. |

### Tracks and blocks

| Tool | Description |
| --- | --- |
| `get_tracks` | Get the settings of tracks, buses, and the master, with their plugins. |
| `add_track` | Add empty tracks, or buses. |
| `update_track` | Change tracks, buses, or the master. |
| `move_track` | Move a track to a free track number. |
| `delete_track` | Delete tracks with their notes, sounds, and automation, or delete buses. |
| `get_blocks` | Get the blocks of a track with their IDs. |
| `add_blocks` | Add empty blocks to a track, or copies of existing blocks. |
| `update_blocks` | Move blocks in time or to another track. |
| `split_blocks` | Split blocks in two. |
| `merge_blocks` | Merge neighbouring blocks into one. |
| `delete_blocks` | Delete blocks with their notes. |

### Notes

| Tool | Description |
| --- | --- |
| `get_notes` | Get the notes of a track or one block with their IDs. |
| `add_notes` | Add notes to a track, or copies of existing notes. |
| `update_notes` | Change the pitch, position, length, or velocity of notes, or shift them by semitones. |
| `split_notes` | Split notes in two at a position. |
| `merge_notes` | Merge notes of the same pitch into one. |
| `delete_notes` | Delete notes. |

### Timeline and automation

| Tool | Description |
| --- | --- |
| `get_timeline` | Get the tempo, meter, key, and section events. |
| `add_timeline_event` | Add tempo, meter, key, or section changes. |
| `update_timeline_event` | Change or move tempo, meter, key, or section changes. |
| `delete_timeline_event` | Delete tempo, meter, key, or section changes. |
| `get_automation` | List which automation a track or the master has, or get the points of one type. |
| `add_automation` | Add automation points to tracks or the master. |
| `update_automation` | Change the position, value, or curve of automation points. |
| `delete_automation` | Delete automation points, or everything of one type. |

### Sounds and plugins

| Tool | Description |
| --- | --- |
| `list_sounds` | List instruments, effects, and presets, including your own saved presets. |
| `list_controls` | List the knobs of a plugin, track, bus, or the master, with units, ranges, defaults, and current values. |
| `load_plugin` | Load instruments or effects into slots. |
| `update_plugin` | Change loaded plugins by loading a preset, setting knobs, or bypassing. |
| `remove_plugin` | Remove plugins from their slots. |
| `save_preset` | Save a built-in plugin's current sound to your account as a new preset. |
| `update_preset` | Rename one of your saved presets, or overwrite it with a plugin's current sound. |
| `delete_preset` | Delete one of your saved presets. This can't be undone. |

### Playback and editing

| Tool | Description |
| --- | --- |
| `play` | Start playback. |
| `pause` | Pause playback. |
| `stop` | Stop playback. |
| `seek` | Move the playhead to a bar. |
| `set_loop` | Turn the loop on for a range of bars, or off. |
| `get_selection` | Get what you have selected in the open song. |
| `select` | Select one track, one plugin slot, or several blocks or notes in the open song. |
| `unselect` | Clear the selection in the open song. |
| `undo` | Undo the last edit, together with the edits right before it in the same group. |
| `redo` | Redo the last undone edit, or all edits of its group. |

### Preferences and feedback

| Tool | Description |
| --- | --- |
| `get_preferences` | Get the app's preferences for one page. |
| `update_preferences` | Change the app's preferences on one page. |
| `send_feedback` | Send your opinion of a song or sound to the TETRAMUSIC team. |

## Docs

- Website: https://tetramusic.ai
- MCP server: https://tetramusic.ai/mcp

Logo is the TETRAMUSIC logo from the vendor's plugin submission.

## License

MIT
