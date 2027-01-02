# Cheap GPUs

Cursor plugin that connects agents to [Cheap GPUs](https://cheap-gpus.com) through Cheap GPUs's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live GPU rental and LLM inference prices for AI assistants - compare cheapest GPU rentals across cloud providers, with price history and forecasts.

## Install

Open Cursor Settings -> Plugins, search for **Cheap GPUs**, and click **Install**. Or run:

```
/add-plugin cheap-gpus
```

## MCP

```json
{
  "mcpServers": {
    "cheap-gpus": {
      "type": "http",
      "url": "https://cheap-gpus.com/mcp"
    }
  }
}
```

Cheap GPUs is a public MCP server. No sign-in required.

## What agents can do

### GPU rentals

| Tool | Description |
| --- | --- |
| `list_gpu_families` | List every tracked GPU family with VRAM, the cheapest on-demand price, and how many providers offer it. |
| `cheapest_gpu` | Get the cheapest current on-demand or spot rental offers for one GPU family. |
| `gpu_price_history` | Get up to 90 days of daily median prices for one GPU family. |
| `gpu_price_forecast` | Get the market-implied future rental price for one GPU family, with today's compute-index benchmarks. |

### LLM inference

| Tool | Description |
| --- | --- |
| `find_model` | Search the LLM catalog by name. |
| `cheapest_model_route` | Find the cheapest inference providers for one LLM. |
| `gpus_needed_for_model` | Estimate how many GPUs an open-weight LLM needs at a given quantization, with the cheapest rental setups. |

## Docs

- Website: https://cheap-gpus.com
- MCP server: https://cheap-gpus.com/mcp

Logo is the Cheap GPUs logo from the vendor's plugin submission.

## License

MIT
