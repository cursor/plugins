# pstack for Pi (pi.dev)

`pstack-pi` brings Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) ("poteto stack") engineering methodology to [Pi](https://pi.dev) — Mario Zechner's minimalist terminal coding agent.

## Installation

Install as a Pi package:
```bash
pi -e ./pstack-pi
```

Or copy skills to `.pi/skills/`:
```bash
mkdir -p .pi/skills/
cp -r pstack-pi/skills/* .pi/skills/
```

## Getting Started

1. Use `/setup-pstack` to configure model choices in `.pi/settings.json` or `AGENTS.md`.
2. Use `/poteto-mode` whenever starting tasks that require high-rigor engineering.

## License

MIT
