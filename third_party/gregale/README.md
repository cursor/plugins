# Gregale

Inspect a deployment from Cursor using [Gregale’s hosted MCP server](https://gregale.dev/docs/cursor). This plugin contains one HTTPS server configuration. It installs no commands, hooks, skills or local processes.

## First connection

1. Enable the plugin in Cursor and open the Gregale MCP connection.
2. Follow the browser sign-in. Select the intended account, limit access to a test app and choose inspection permissions for the first connection.
3. Ask the agent to list the apps visible to this connection. Check that the expected app is present before requesting deployment data.

## Try a read-only check

> Which release currently serves my test app? Check its health and report the observed status and timestamp. Do not change anything.

If the app is missing, verify the selected account and app scope. If you have already configured the hosted endpoint manually or installed the standalone Gregale plugin, keep only one connection enabled.

## Permissions and data

Cursor sends tool arguments to `https://api.gregale.dev/mcp`. Gregale can return app metadata, diagnostics and logs within the access you grant. Exclude credentials and personal data from prompts. A connection with write permissions can change deployments and traffic. Review the target and plan before approving any changes. A separate CLI login has its own permissions.

See [agent access and approvals](https://gregale.dev/docs/agents) for setup details. This integration uses the same endpoint as the [standalone Gregale plugin](https://github.com/gregale-dev/gregale-cursor-plugin).
