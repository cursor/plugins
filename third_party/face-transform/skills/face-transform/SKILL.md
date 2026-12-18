---
name: face-transform
description: Analyze faces or apply a requested face transformation to an image using the hosted Face Transform MCP in Grok Build.
---

# Face Transform

Use the plugin’s `face` MCP at `https://face.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Face Transform → Configure**.

Use `face_get_usage_guide` to select an operation. For landmarks, pass the image URL to `face_detect_keypoints`; use `mode: 1` to analyze only the largest face. This call returns the analysis directly.

To retouch an image use `face_beautify`. For a requested swap, `face_swap` takes both `source_image_url` and `target_image_url`. Return the supplied image result or the tool’s error.

[Face Transform service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/face-transform/SKILL.md)
