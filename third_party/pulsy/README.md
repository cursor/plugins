# Pulsy

Cursor plugin that connects agents to [Pulsy](https://protocols.pulsy.app) through Pulsy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search real cross-chain transfers indexed by XFlow: filter by chain, bridge, address, transaction hash or time. For cross-chain protocols it also returns contracts, events and ABIs, checked against their sources.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pulsy**.
3. Click **Install**.

Or run `/add-plugin pulsy` in chat.

## MCP

```json
{
  "mcpServers": {
    "pulsy": {
      "type": "http",
      "url": "https://protocols.pulsy.app/mcp"
    }
  }
}
```

Pulsy's hosted MCP server is a public read-only server that requires no sign-in or API key.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_protocols` | Lists the protocols with slug, name and category. Filter by category or text. |
| `get_protocol` | Overview of one protocol and the keys of its page sections. |
| `read_section` | Text of one page section with its citations. |
| `lookup` | Identify what an address, transaction hash, topic0 or selector is (protocol, contract, chain). |
| `get_contracts` | Contract addresses of a protocol by chain. |
| `get_events` | Events of a protocol: side, contract, key fields and topic0. |
| `get_facts` | Visible facts of a protocol: addresses, program ids and parameters. |
| `search` | Searches page sections and passages of uploaded documents (docs, code, ABIs) of one or all protocols. |
| `get_abi` | Full ABI of a contract of a protocol, with chain, address and source. |
| `list_bridges` | XFlow's bridge keys and chain keys with their names. |
| `find_transfers` | Searches real cross-chain transfers indexed by XFlow with optional filters. |
| `get_transfer` | Fetch one transfer as XFlow's JSON with every field or selected fields. |

## Docs

- Website: https://protocols.pulsy.app
- MCP server URL: https://protocols.pulsy.app/mcp

Logo is the Pulsy logo from the vendor's plugin submission.

## License

MIT
