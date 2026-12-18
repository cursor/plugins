# Requirements

hypo-stack layers on pstack. Check it before any work. If it is missing, stop and tell the user to install the `pstack` plugin. Do not improvise its principles.

| Plugin | Installed when | Reach its files |
|---|---|---|
| `pstack` | `pstack:setup-pstack` is in your skill list | pstack's principle leaves are hidden from the list. They sit beside `setup-pstack`, so find `skills/setup-pstack/SKILL.md` under `~/.claude/plugins/cache/*/pstack/*/`, take the newest version, and read `../principle-<name>/SKILL.md`, `../unslop/SKILL.md`, and `../technical-writing/SKILL.md` from there. If a pstack skill was already loaded this session, its base directory gives the same folder. |

The tools in [`../scripts/`](../scripts/) need Python 3.9 or newer and nothing else. On Windows, `python` may be the Microsoft Store stub, which prints `Python` and exits 49. Use `uv run python`, or `py -0p` to list the interpreters and `py -V:<tag>` to pick one.
