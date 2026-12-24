# AlfredCamera

Cursor plugin that connects agents to [AlfredCamera](https://alfred.camera) through AlfredCamera's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AlfredCamera turns a spare iPhone, iPad or Android device into a security camera, so you can check on your home, pets or family while you're away, with no camera to buy or install. Use it as a home camera, baby monitor or pet camera, and give an old phone a second life! Scan a QR code in chat and your camera is ready in minutes. Then ask AlfredCamera what's happening at home, just like texting a friend: you get a live photo and a clear answer about what's going on. Add this plugin to join AlfredCamera and set up your first camera in your next chat!

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **AlfredCamera**.
3. Click **Install**, then complete the AlfredCamera sign-in prompt.

Or run `/add-plugin alfredcamera` in chat.

## MCP

```json
{
  "mcpServers": {
    "alfredcamera": {
      "type": "http",
      "url": "https://service.mcp.alfredcamera.cloud/mcp"
    }
  }
}
```

AlfredCamera supports dynamic client registration over OAuth, so there is no client ID or API key to configure. Each person signs in with their own AlfredCamera account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `get_my_account`, `get_my_subscription`, `get_app_links` |
| Cameras | `list_cameras`, `get_snapshot`, `start_camera_pairing`, `check_camera_pairing` |

## Docs

- Website: https://alfred.camera
- MCP server: https://service.mcp.alfredcamera.cloud/mcp

Logo is the AlfredCamera logo from the vendor's plugin submission.

## License

MIT
