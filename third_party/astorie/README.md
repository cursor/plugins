# Astorie

Cursor plugin that connects agents to [Astorie](https://astorie.ai/mcp) through Astorie's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Use Astorie from chat to browse image and video models, get a credit quote, and open saved results in the Astorie canvas. The connector is free to install. Optional media generation uses credits on your Astorie account.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Astorie**.
3. Click **Install**, then complete the Astorie sign-in prompt.

Or run `/add-plugin astorie` in chat.

## MCP

```json
{
  "mcpServers": {
    "astorie": {
      "type": "http",
      "url": "https://astorie.ai/api/mcp"
    }
  }
}
```

Astorie supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Astorie account.

## What agents can do

| Tool |
| --- |
| `add_canvas_nodes` |
| `add_element_files` |
| `analyze_take` |
| `analyze_video` |
| `analyze_video_cast` |
| `apply_clip_tool` |
| `arrange_canvas_nodes` |
| `cancel_generation` |
| `canvas_capabilities` |
| `change_camera_angle` |
| `clean_plate` |
| `complete_canvas_upload` |
| `connect_canvas_nodes` |
| `copy_content` |
| `create_canvas_upload` |
| `create_element` |
| `create_folder` |
| `create_project` |
| `crop_image` |
| `delete_element` |
| `disconnect_canvas_nodes` |
| `duplicate_canvas_nodes` |
| `edit_canvas_nodes` |
| `edit_composition` |
| `edit_image_object` |
| `edit_options` |
| `edit_video` |
| `enhance_image` |
| `enhance_prompt` |
| `erase_image_object` |
| `export_edit` |
| `export_passes` |
| `extract_frame` |
| `finalize_swap` |
| `finish_image_upload` |
| `gallery_page` |
| `generate_3d` |
| `generate_audio` |
| `generate_image` |
| `generate_image_batch` |
| `generate_video` |
| `generate_video_batch` |
| `get_balance` |
| `get_canvas` |
| `get_edit_composition` |
| `get_elements` |
| `get_job` |
| `get_node_history` |
| `get_project` |
| `get_video_analysis` |
| `get_workspace_credits` |
| `get_workspace_usage` |
| `group_canvas_nodes` |
| `image_analysis` |
| `image_expand` |
| `image_text` |
| `import_audio` |
| `import_image` |
| `import_video` |
| `inpaint_image` |
| `jobs_wait` |
| `lipsync` |
| `list_brand_kits` |
| `list_connections` |
| `list_models` |
| `list_projects` |
| `list_studio_options` |
| `list_transactions` |
| `list_uploads` |
| `list_voices` |
| `list_workspaces` |
| `move_canvas_nodes` |
| `move_project` |
| `poll_job` |
| `poll_jobs` |
| `prepare_canvas_media` |
| `preview_canvas_changes` |
| `preview_member_credit_limit` |
| `quote` |
| `recolor_image` |
| `remove_background` |
| `remove_canvas_nodes` |
| `remove_element_file` |
| `remove_workspace_member` |
| `rename_element` |
| `rename_project` |
| `reparent_canvas_nodes` |
| `resolve_element_references` |
| `retake_video` |
| `review_vfx` |
| `search_content` |
| `search_elements` |
| `search_nodes` |
| `segment_video` |
| `select_image` |
| `send_feedback` |
| `set_canvas_edge_ports` |
| `set_element_primary_file` |
| `set_member_credit_limit` |
| `show_elements` |
| `show_generation` |
| `show_projects` |
| `show_studio_options` |
| `show_uploads` |
| `split_clip_audio` |
| `split_layers` |
| `start_image_upload` |
| `swap_video` |
| `transcribe` |
| `type_catalog` |
| `undo_canvas_changes` |
| `ungroup_canvas_nodes` |
| `update_workspace_member_role` |
| `upload_image` |
| `upload_image_data` |
| `upload_video` |
| `upscale_image` |
| `upscale_video` |
| `verify_element` |
| `vfx_catalog` |
| `vfx_edit` |
| `view_media` |

## Docs

- Website: https://astorie.ai/mcp
- Server URL: https://astorie.ai/api/mcp

Logo is the Astorie logo from the vendor's plugin submission.

## License

MIT
