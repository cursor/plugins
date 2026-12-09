# ProSocial

Cursor plugin that connects agents to [ProSocial](https://app.tryprosocial.com) by Science of People through ProSocial's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Take the People Skills Index (PSI), check and rewrite messages for warmth and competence in your own voice, audit first impressions, build pre-meeting briefs from public bios, and pull Science of People tactics, conversation starters, and practice recommendations for the signed-in ProSocial member.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ProSocial**.
3. Click **Install**, then complete the ProSocial sign-in prompt.

Or run `/add-plugin prosocial` in chat.

## MCP

```json
{
  "mcpServers": {
    "prosocial": {
      "type": "http",
      "url": "https://app.tryprosocial.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE against ProSocial, requesting the `openid` and `people_skills:read` scopes. Cursor prompts for ProSocial sign-in when the plugin connects. There is no API key or client ID to configure.

## What agents can do

| Category | Tools |
| --- | --- |
| People Skills Index | `open_people_skills_index`, `continue_people_skills_index`, `people_skills_index_panel` (app-only panel state) |
| Profile, voice, and focus | `get_my_people_skills_profile`, `get_my_writing_fingerprint`, `get_my_active_focus`, `save_people_skills_goal` |
| Message checks and rewrites | `check_message_warmth_competence`, `rewrite_message_in_my_voice` |
| First impressions and meeting prep | `audit_first_impression`, `brief_public_counterpart` |
| Research and starters | `lookup_people_skills_tactic`, `get_conversation_starters` |
| Behavioral Lab | `get_behavioral_lab_experiments`, `log_behavioral_lab_observation` |
| Practice and coaching | `recommend_practice_exercise`, `list_upcoming_charisma_dojos`, `find_people_coach` |

The server also exposes 4 resources (`prosocial://people-skills-profile/current`, `prosocial://ai-writing-fingerprint/current`, `prosocial://active-focus/current`, `prosocial://behavioral-lab/experiments`) and 6 prompts (`prep_difficult_conversation`, `polish_message_in_my_voice`, `audit_my_first_impression`, `prep_to_meet_someone`, `networking_wingman`, `run_behavioral_experiment`).

The plugin includes one skill, `personalize-with-prosocial`, which tells agents when to use each tool.

## Notes

- Tool calls run as the ProSocial member who authorizes the connection. No tool can select another user or edit PSI scores.
- Profile, active focus, and goal tools honor the member's **Share with AI apps** setting. The Writing Fingerprint has its own sharing switch, off by default.
- Drafts, bios, and public URLs sent to the analysis, rewrite, and brief tools are processed in memory and not stored or logged.
- Some tools need a full ProSocial membership and return `upgrade_required` otherwise.
- ProSocial hosts the server itself; this plugin does not wrap a local stdio server.

## Docs

- Website: https://app.tryprosocial.com
- Technical details: https://github.com/science-of-people/prosocial-plugin/blob/main/docs/technical.md
- Support: https://support.tryprosocial.com
- Privacy: https://tryprosocial.com/privacy/
- Terms: https://tryprosocial.com/terms/
- Server URL: https://app.tryprosocial.com/mcp

Logo is ProSocial's official mark, from the `science-of-people/prosocial-plugin` GitHub repository.

## License

MIT
