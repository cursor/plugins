---
name: use-xns-storage
description: Move data in and out of XNS Storage after set-up. Gives the exact commands to upload, download, list, sync, share and delete objects through an XNS Relayer with the xns command line, the AWS CLI, rclone, boto3 and restic, all using the keys in ~/.xns/credentials. Use when the user has an XNS Relayer or XNS keys and asks to store, back up, fetch, list, sync or share files on XNS, asks for the XNS S3 endpoint or keys, or asks to point an S3 tool, SDK or AI agent at XNS.
---

# Use XNS Storage

A running Relayer serves S3 on port 9000 of the machine it runs on, over plain HTTP
(`http://localhost:9000` on that machine), and over HTTPS on port 9443 once a certificate is set
up. Any S3 tool works with it once it has the endpoint and a key pair. The XNS Relayer MCP tools
set the Relayer up and manage it; they do not move files. Moving data is done with the commands
below.

If the user has no Relayer yet, say so and offer the set-up (the `set-up-xns-storage` skill). Do
not begin it unless they ask.

## Rules

- Never print a secret key into the conversation, and never ask the user to paste one. Read
  keys from `~/.xns/credentials` inside the command that needs them.
- Ask before deleting objects or buckets, and before a sync that deletes (`--delete`).
- Say what a command will upload or download before running it on a large folder.

## The keys file

The `xns` command line, the `setup_cli_credentials` MCP tool and `xns auth login` keep keys in
`~/.xns/credentials`, readable by the user only. It is JSON:

```json
{
  "version": 1,
  "profiles": {
    "default": {
      "endpoint": "http://localhost:9000",
      "access_key_id": "<access key>",
      "secret_access_key": "<secret key>"
    }
  },
  "active_profile": "default"
}
```

A profile may hold more fields than these. `active_profile` names the profile plain `xns`
commands use. `xns auth status` shows the
signed-in identity and the Relayer address without the secret. With no file yet, the user makes
a key pair in the Relayer dashboard (Identity & Access, Users, Create User), then runs this in
their own terminal, not through the agent, since it asks for the secret key:

```bash
unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY
xns auth login --endpoint http://localhost:9000 --access-key <access key>
```

It asks for the secret key without echo and writes the file. Clear the two AWS variables first:
while `AWS_SECRET_ACCESS_KEY` is set, `xns auth login` saves that value instead of asking. Other
tools take the same keys and endpoint.

To hand the active profile to the AWS CLI, rclone or a program, export it in the shell that runs
them (set `XNS_PROFILE` first to pick another profile). An agent's shell calls often start a
fresh shell each time, so put the export and the commands that use it in one call; otherwise
those tools fall back to any other AWS keys on the machine. The commands below stop with "run
the export first" when it is missing.

```bash
eval "$(python3 - <<'PY'
import json, os, shlex
creds = json.load(open(os.path.expanduser("~/.xns/credentials")))
p = creds["profiles"][os.environ.get("XNS_PROFILE") or creds["active_profile"]]
for name, value in (("AWS_ACCESS_KEY_ID", p["access_key_id"]),
                    ("AWS_SECRET_ACCESS_KEY", p["secret_access_key"]),
                    ("XNS_ENDPOINT", p["endpoint"]),
                    ("AWS_DEFAULT_REGION", "us-east-1")):
    print(f"export {name}={shlex.quote(value)}")
PY
)"
```

While `AWS_ACCESS_KEY_ID` is set, `xns` uses those variables and skips its saved profile and
its endpoint. Run `unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY` before going back to plain
`xns` commands, or give `xns` its `--profile <name>` option.

## The xns command line

`xns` speaks S3, reads `~/.xns/credentials` itself, and prints JSON with `--json`. If `xns
version` fails, download it for the platform and check it (Linux on Intel or AMD shown; use
`linux-arm64`, `darwin-arm64`, `darwin-amd64` or `windows-amd64/xns.exe` in both addresses for
other machines):

```bash
curl -fLO https://releases.xns.tech/xns-cli/release/linux-amd64/xns
curl -fLO https://releases.xns.tech/xns-cli/release/linux-amd64/xns.sha256
sha256sum -c xns.sha256 && chmod +x xns
./xns version
```

On macOS, check with `shasum -a 256 -c xns.sha256`, then
`xattr -d com.apple.quarantine ./xns 2>/dev/null || true`. On Windows,
`certutil -hashfile xns.exe SHA256` must match the hex at the start of `xns.exe.sha256`. Move
the file to a folder on the `PATH`. With Go installed,
`go install gitlab.com/scpcorp/xns-cli/cmd/xns@master` builds it instead.

```bash
xns ls                                         # list buckets
xns mb s3://my-bucket                          # make a bucket
xns cp ./report.pdf s3://my-bucket/            # upload a file
xns cp ./dataset/ s3://my-bucket/dataset/      # upload a folder, recursively
xns cp "./logs/*.gz" s3://my-bucket/logs/      # upload matching files
xns cp s3://my-bucket/report.pdf ./            # download a file
xns cp "s3://my-bucket/dataset/*" ./dataset/   # download everything under a prefix
xns ls s3://my-bucket/dataset/                 # list objects
xns sync ./dataset/ s3://my-bucket/dataset/    # copy only what changed
xns sync "s3://my-bucket/dataset/*" ./dataset/ # the same, the other way
xns presign --expire 24h s3://my-bucket/report.pdf   # time-limited link to share
xns cat s3://my-bucket/notes.txt               # print an object
tar czf - ./src | xns pipe s3://my-bucket/src.tar.gz # upload standard input
xns du "s3://my-bucket/*"                      # space used
xns rm s3://my-bucket/report.pdf               # delete an object (ask first)
xns --json ls s3://my-bucket/                  # JSON lines, for scripts and agents
xns --profile xns-cli-2 ls                     # another profile in the keys file
```

`xns sync --delete` also removes what the source no longer has; ask first. `xns <command>
--help` shows each command's options.

## AWS CLI

In the same shell call as the export above, pass the endpoint on each command:

```bash
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" ls
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" mb s3://my-bucket
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" cp ./report.pdf s3://my-bucket/
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" cp ./dataset/ s3://my-bucket/dataset/ --recursive
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" sync ./dataset/ s3://my-bucket/dataset/
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" cp s3://my-bucket/report.pdf ./
aws s3 --endpoint-url "${XNS_ENDPOINT:?run the export first}" presign s3://my-bucket/report.pdf --expires-in 86400
aws s3api --endpoint-url "${XNS_ENDPOINT:?run the export first}" list-objects-v2 --bucket my-bucket --prefix dataset/
```

## rclone

rclone reads a remote from environment variables, so nothing is written to its config file.
In the same shell call as the export above. The parentheses run it in a subshell, so a missing
export stops the whole block instead of letting rclone run with no endpoint:

```bash
(
: "${XNS_ENDPOINT:?run the export first}"
export RCLONE_CONFIG_XNS_TYPE=s3
export RCLONE_CONFIG_XNS_PROVIDER=Other
export RCLONE_CONFIG_XNS_ENDPOINT="$XNS_ENDPOINT"
export RCLONE_CONFIG_XNS_ACCESS_KEY_ID="$AWS_ACCESS_KEY_ID"
export RCLONE_CONFIG_XNS_SECRET_ACCESS_KEY="$AWS_SECRET_ACCESS_KEY"
rclone lsd xns:
rclone copy ./dataset xns:my-bucket/dataset --progress
rclone ls xns:my-bucket
)
```

`rclone sync ./dataset xns:my-bucket/dataset` copies only what changed and also deletes at the
target what the source no longer has: ask first. `rclone copy xns:my-bucket/dataset ./dataset`
downloads.

For a saved remote instead, `rclone config create xns s3 provider=Other endpoint=<endpoint>
access_key_id=<key> secret_access_key=<secret>` writes it to the rclone config file; have the
user run it, since it puts the secret key on the command line.

## Python (boto3)

```python
import json, os
import boto3
from botocore.config import Config

creds = json.load(open(os.path.expanduser("~/.xns/credentials")))
p = creds["profiles"][creds["active_profile"]]
s3 = boto3.client(
    "s3",
    endpoint_url=p["endpoint"],
    aws_access_key_id=p["access_key_id"],
    aws_secret_access_key=p["secret_access_key"],
    region_name="us-east-1",
    config=Config(signature_version="s3v4", s3={"addressing_style": "path"}),
)

s3.create_bucket(Bucket="my-bucket")
s3.upload_file("report.pdf", "my-bucket", "report.pdf")
s3.download_file("my-bucket", "report.pdf", "report-copy.pdf")
for obj in s3.list_objects_v2(Bucket="my-bucket").get("Contents", []):
    print(obj["Key"], obj["Size"])
url = s3.generate_presigned_url("get_object", Params={"Bucket": "my-bucket", "Key": "report.pdf"}, ExpiresIn=3600)
```

For LangChain document loaders and stores, the `langchain-xns` package
(`pip install langchain-xns`) reads `~/.xns/credentials` on its own. Node.js programs use
`@aws-sdk/client-s3` with the same endpoint, keys, region `us-east-1` and
`forcePathStyle: true`.

## restic

In the same shell call as the export above:

```bash
export RESTIC_REPOSITORY="s3:${XNS_ENDPOINT:?run the export first}/my-backups"
export RESTIC_PASSWORD_FILE=~/.config/restic-password   # the user keeps this file
restic init
restic backup ~/Documents
restic snapshots
```

Guides for more tools, such as Velero, pgBackRest, Duplicati, Nextcloud and Terraform, are at
https://xns.tech/docs.

## When something does not work

- **Cannot connect**: check that the Relayer runs (`docker ps --filter name=xns-relayer`), that
  it is claimed and the owner has signed in to its dashboard (S3 starts only after both), and
  that the endpoint is `http://` on port 9000, or `https://` on port 9443 with a certificate.
- **Access denied**: check that the keys are the ones from this Relayer's dashboard and that the
  bucket exists. `xns auth status` shows which Relayer and identity the active profile uses.
- **A tool ignores the keys file**: only `xns` and `langchain-xns` read it themselves; the
  others need the export above.
- More fixes: https://xns.tech/troubleshooting.
