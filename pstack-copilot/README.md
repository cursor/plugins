# pstack for GitHub Copilot

`pstack-copilot` brings Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) ("poteto stack") engineering methodology to GitHub Copilot.

## Installation

Add skills to your repository:
```bash
mkdir -p .github/skills/
cp -r pstack-copilot/skills/* .github/skills/
```

Or install as an agent plugin.

## Getting Started

1. Use `/setup-pstack` to configure model preferences in `.github/rules/pstack-models.md` or `.github/copilot-instructions.md`.
2. Use `/poteto-mode` whenever starting tasks that require high-rigor engineering.

## License

MIT
