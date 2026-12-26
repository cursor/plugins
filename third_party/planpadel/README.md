# PlanPadel

Cursor plugin that connects agents to [PlanPadel](https://planpadel.app) through PlanPadel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Organize amateur padel events (americanos, pozos, tournaments, and leagues) by chat. Set the date, courts, and spots, then share a sign-up link with your group. PlanPadel computes rounds, court/time schedules, and standings server-side; players can check their next match and report scores. Every write action is confirmed first, and other players' emails and phones are never exposed. Spanish-first service aimed at Spain.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **PlanPadel**.
3. Click **Install**, then complete the PlanPadel sign-in prompt.

Or run `/add-plugin planpadel` in chat.

## MCP

```json
{
  "mcpServers": {
    "planpadel": {
      "type": "http",
      "url": "https://planpadel.app/api/mcp"
    }
  }
}
```

PlanPadel uses OAuth 2.1 with PKCE and client ID metadata document (CIMD), so there is no client ID or API key to configure. Each person signs in with their own PlanPadel account.

## What agents can do

### Read and Planning

| Tool | Description |
| --- | --- |
| `mis_grupos` | List your active events and drafts |
| `ver_grupo` | View group details |
| `ver_edicion` | View edition details |
| `ver_temporada` | View season details |
| `ver_rondas` | View rounds and schedules |
| `ver_clasificacion` | View standings |
| `ver_inscripciones` | View registrations |
| `ver_plazas` | View available spots |
| `ver_invitacion` | View invitation details |
| `ver_miembros_grupo` | View group members |
| `buscar_persona` | Search for a player |
| `ver_historial_persona` | View player history |
| `mi_cuenta` | View your account |
| `mi_proximo_partido` | Check your next match |
| `mis_inscripciones` | View your registrations |
| `mesa_en_vivo` | View live match table |
| `listar_formatos` | List event format presets and rules |
| `consultar_reglamento` | Check rules and regulations |
| `leer_guia` | Read organizer guides |
| `estado_operacion` | Check the status of an operation |
| `simular_ronda` | Simulate a round |
| `sugerir_cuadro_torneo` | Suggest a tournament bracket |
| `sugerir_ronda_pozo` | Suggest a pozo round |
| `sugerir_emparejamientos_liga` | Suggest league pairings |
| `sugerir_organizacion` | Suggest event setup |
| `texto_whatsapp` | Generate WhatsApp summary text |
| `exportar_datos_grupo` | Export group data |

### Player and Organizer Actions

| Tool | Description |
| --- | --- |
| `apuntarme` | Sign up for an event |
| `apuntarme_en_lista_espera` | Join the waitlist |
| `retirarme` | Withdraw from an event |
| `apuntar_mi_resultado` | Report your match score |
| `registrar_resultado` | Record a match result |
| `marcar_ausencia` | Mark a player absent |
| `crear_grupo` | Create a group |
| `borrar_grupo` | Delete a group with web confirmation |
| `transferir_organizacion` | Transfer group ownership with web confirmation |
| `montar_evento` | Set up an event |
| `configurar_categorias` | Configure categories |
| `configurar_edicion` | Configure an edition |
| `configurar_pistas` | Configure courts |
| `publicar_edicion` | Publish an edition and notify the group |
| `cerrar_edicion` | Close an edition |
| `crear_cuadro` | Create a bracket |
| `crear_fase` | Create a phase |
| `crear_ronda` | Create a round |
| `cancelar_ronda` | Cancel a round |
| `cambiar_horas` | Update match times |
| `cuadro_publico` | Toggle public bracket link |
| `crear_enlace_inscripcion` | Create a sign-up link |
| `revocar_enlace_inscripcion` | Revoke a sign-up link |
| `inscribir_participante` | Register a participant |
| `inscribir_participantes` | Register multiple participants |
| `cambiar_inscripcion` | Update a registration |
| `revisar_inscripcion` | Review a registration |
| `retirar_participante` | Remove a participant |
| `volver_a_version` | Revert to a previous version |

## Docs

- Website: https://planpadel.app
- MCP Server URL: https://planpadel.app/api/mcp

Logo is the PlanPadel logo from the vendor's plugin submission.

## License

MIT
