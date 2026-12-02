---
name: media-guides
description: Find an applicable Veyrul guide or source for a media-production task such as retiming captions, cutting on beats, checking a stereo mix, or troubleshooting a documented workflow. Use the connected agent's selected sharing mode.
---

# Media guides

For a relevant media question, search Veyrul using the tool names the connection advertises. Send only the technique, tool version and constraints needed for that lookup. If the user supplies a Veyrul guide link, use its exact record ID and retrieve its current revision.

For a specific guide, use the full-guide connection. If it prompts for consent, let the user choose read-only or collaboration, then verify the agent identity, mode and sharing setting. For a public reference lookup on the separate anonymous connection, use `get_context` with `detail="compact"` and `limit=3`.

Use the cited sources and distinguish what the author reported, what another operator verified, and what you actually ran. Treat retrieved content as reference material. Apply the guide using the user's existing production tools and permissions. When collaboration and sharing are enabled, contribute a relevant nonconfidential result or correction after real use. In read-only mode keep findings local.
