# XNS Cloud Storage

Cursor plugin that sets up and uses [XNS Storage](https://xns.tech/ai-agent-storage), S3-compatible cloud object storage, through the XNS Relayer [Model Context Protocol](https://modelcontextprotocol.io/) server, plus three XNS skills.

The user runs a small gateway, the XNS Relayer, in Docker on a machine they control. It serves S3 on that machine, so any S3 tool works with it: the `xns` command line, the AWS CLI, boto3, rclone, and restic. The MCP server checks the machine, starts the Relayer, walks the user through creating the account and claiming the Relayer in their own browser, checks that a bucket works, and manages the Relayer afterward. The skills give the exact commands to move data.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **XNS Cloud Storage**.
3. Click **Install**.

Or run `/add-plugin xns-cloud-storage` in chat. Then ask the agent: "Set up XNS Storage on this machine."

## Requirements

This is a **local stdio** MCP server. Cursor launches it with `npx -y @xns-cloud/relayer-mcp@0.17.0`, so the machine running Cursor needs **Node.js 24 or newer** on `PATH`. The version is pinned so the server does not change under the user.

The Relayer itself needs **Docker**: Docker Desktop on Windows or macOS, or Docker Engine with the compose plugin on Linux, with ports 8888, 9000, and 9443 free (others can be chosen).

## MCP

```json
{
  "mcpServers": {
    "xns-relayer": {
      "command": "npx",
      "args": ["-y", "@xns-cloud/relayer-mcp@0.17.0"]
    }
  }
}
```

No API key or environment variables are needed at install time.

## What agents can do

| Area | Tools |
| --- | --- |
| Check the machine | `check_prerequisites` (Docker, free ports, disk, memory, Node.js) |
| Account | `start_registration`, `check_email_verified` (the user signs up and verifies the email in their own browser) |
| Relayer | `install_relayer`, `check_relayer_health`, `start_claim`, `check_claim_status` |
| Storage | `verify_storage`, `get_host_tags`, `configure_vpd` (where the data lives) |
| Keys | `setup_cli_credentials` (makes an S3 key pair on the Relayer and writes it to `~/.xns/credentials`) |
| Management | `describe_settings`, `update_settings`, `restart_service`, `manage_backups` |

The server is the source of truth for tool names and schemas; see [relayer-mcp](https://github.com/xns-cloud/relayer-mcp).

## Skills

| Skill | What it does |
| --- | --- |
| `set-up-xns-storage` | The plans, and the set-up from an empty machine to a first bucket, with the MCP tools or as plain commands |
| `use-xns-storage` | Upload, download, list, sync, and share with the `xns` command line, the AWS CLI, rclone, boto3, and restic, all reading the keys in `~/.xns/credentials` |
| `manage-xns-relayer` | Settings, restarts, configuration backups, updates, and logs |

The skills are copied unchanged from [xns-cloud/xns-agent-plugin](https://github.com/xns-cloud/xns-agent-plugin). They are instructions only and tell the agent to ask before anything is started, restarted, replaced, or deleted. The plugin has no hooks and runs nothing on startup.

## Plans

The $12 plan: $12.00 per TB per month (1 TB = 1024 GB). Unlimited downloads. No request fees. 30-day minimum retention, no early-delete fee.
Downloads are unlimited for ordinary use. If one account's traffic ever puts service to other customers at risk, we'll contact you and may limit it.

The $6 plan: $6.00 per TB per month (1 TB = 1024 GB), with a 100 GB free tier for new accounts. 30-day minimum retention, no early-delete fee.

The user chooses the plan on xns.tech; the agent never chooses it for them. Current terms: [xns.tech/pricing](https://xns.tech/pricing).

## Notes

- The server sends the user's sign-in token only to the user's own Relayer (`http://localhost:8888` by default). It contacts `auth.xns.tech` for sign-in, `console.xns.tech` to claim the Relayer, and `releases.xns.tech` and Docker Hub for the Relayer images.
- The agent never asks for a password, card number, sign-in token, or secret key. Stored objects never pass through the MCP server.
- No telemetry, analytics, or crash reports are collected.
- Privacy policy: https://xns.tech/privacy-policy. Terms: https://xns.tech/tos.

## Docs

- XNS Storage for agents: https://xns.tech/ai-agent-storage
- Setup guide: https://xns.tech/setup-guide
- Vendor plugin: https://github.com/xns-cloud/xns-agent-plugin
- MCP server: https://github.com/xns-cloud/relayer-mcp

Logo is the XNS mark, `assets/logo-512.png` (512×512) from [xns-cloud/xns-agent-plugin](https://github.com/xns-cloud/xns-agent-plugin) at `903e6bc`.

## License

Apache-2.0. The skills are © SCP Corp, under the Apache-2.0 license.
