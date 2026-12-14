---
name: manage-xns-relayer
description: Look after a running XNS Relayer, the gateway of XNS Storage. Changes its settings, restarts it, backs up and restores its configuration, updates it to the current release, reads its logs and makes S3 keys for the xns command line, with the XNS Relayer MCP tools when they are loaded and with Docker commands or the dashboard when they are not. Use when the user asks to change, restart, update, back up, restore or check an XNS Relayer, or asks why an XNS Relayer is not working.
---

# Manage an XNS Relayer

Make a change only when the user asks for it. Before anything is restarted, replaced or
restored, say what will happen and wait for the user to agree.

## With the XNS Relayer MCP tools

- **Settings**: `describe_settings` lists what can be changed, with current values and
  guidance. Show the user the change, then apply it with `update_settings`. If the result says
  `require_restart`, run `restart_service`, then `check_relayer_health`.
- **Restarts** interrupt traffic. `restart_service` restarts one part (`hostio`, `gateway`,
  `s3gateway`, `database`) or all of them. Tell the user first and wait for them to agree.
- **Health**: `check_relayer_health` checks the dashboard, S3 and the monitoring, with
  `ui_port` and `s3_port` when the Relayer does not use 8888 and 9000.
- **Configuration backups**: `manage_backups` lists, starts, restores and deletes them. A
  restore overwrites the current configuration and a delete removes a backup, so confirm with
  the user first and say which parts (`db`, `conf`, `hostio`, `samba`) are affected. Suggest a
  fresh backup before a restore.
- **Where the data lives**: `get_host_tags` shows the host choice in use and the tags to pick
  from; `configure_vpd` with `dry_run: true` shows how many hosts a new choice matches before it
  is applied.
- **Keys for the xns command line**: once `check_claim_status` reaches STATE_3,
  `setup_cli_credentials` makes an S3 key pair with the server's own sign-in and adds it to
  `~/.xns/credentials`. It takes nothing pasted by the user. Profiles that hold keys are kept:
  when `default` already holds keys, the new ones go in a new profile. Give the user the `xns`
  command from the reply.

Tool errors name the cause and the fix. Tell the user what the error says.

## Without the tools

Settings, restarts and configuration backups are also on the Configuration page of the Relayer
dashboard, `http://localhost:8888` on the Relayer's machine. From a shell, in the folder that
holds the Relayer's `docker-compose.yml` (`~/xns-relayer` when set up by hand,
`/opt/xns-relayer` when set up by the installer):

```bash
docker compose ps                        # what runs, and its state
docker compose logs --tail=100 relayer   # recent Relayer log lines
docker compose restart relayer           # restart the Relayer (interrupts traffic: ask first)
docker compose up -d                     # start everything after a change to .env
```

If `docker compose ps` names the Relayer service differently, use that name.

- **Update to the current release**, keeping settings and data:
  `cp docker-compose.yml docker-compose.yml.previous && curl -fsSL -o docker-compose.yml https://releases.xns.tech/relayer/release/docker-compose.yml && docker compose up -d`.
  To go back: `cp docker-compose.yml.previous docker-compose.yml && docker compose up -d`.
- **Other ports**: set `UI_PORT`, `S3_PORT` and `S3_TLS_PORT` in `.env`, then
  `docker compose up -d`. S3 tools then need the new S3 port in their endpoint, and
  `~/.xns/credentials` too: the user runs, in their own terminal,
  `unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY` and then
  `xns auth login --endpoint http://localhost:<port> --access-key <key>`, which asks for the
  secret key.
- **HTTPS for S3** on port 9443: set up a certificate in the dashboard, either automatic or
  one the user brings.
- **Keys**: the dashboard's Identity & Access, Users, Create User makes a key pair. The secret is
  shown once.

`docker compose down -v` deletes the Relayer's database, configuration, claim and stored
objects. Never suggest it on your own, and say what it deletes if the user asks for it.

## Rules for secrets

Never ask the user to paste a sign-in token, a password or a secret key, and never print a
secret key into the conversation unless the user asks for it.

More fixes: https://xns.tech/troubleshooting and
https://github.com/xns-cloud/relayer-mcp#troubleshooting.
