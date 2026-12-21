# Relevé de Compte

Cursor plugin that connects agents to [Relevé de Compte](https://relevedecompte.fr/) through Relevé de Compte's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare les produits bancaires proposés en France avec des chiffres à jour, en euros pour votre cas : livrets d'épargne, crédits immobiliers et à la consommation, assurance de prêt, frais d'assurance-vie et de PER, cartes bancaires. Les pages officielles des établissements sont relues en continu ; chaque offre porte la date de son relevé et le lien de sa source. Lecture seule, sans compte ni connexion, aucune donnée personnelle demandée. Indique aussi l'offre en tête d'un comparatif et le lien pour être prévenu gratuitement quand elle change.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Relevé de Compte** and click Install.

Or run `/add-plugin releve-de-compte`.

## MCP

```json
{
  "mcpServers": {
    "releve-de-compte": {
      "type": "http",
      "url": "https://relevedecompte.fr/mcp"
    }
  }
}
```

Relevé de Compte's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Compare | Compare French savings accounts, loans, loan insurance, life insurance and retirement plan fees, and bank cards. | `comparer_livrets_epargne`, `comparer_credits`, `comparer_assurances_pret`, `comparer_frais_assurance_vie`, `comparer_cartes_bancaires` |
| Rankings | Read a Relevé de Compte comparison ranking and get the link to be notified when it changes. | `lire_comparatif`, `suivre_releve_de_compte` |
| Calculators | Run a calculator from the site. | `simuler_calculette` |

## Docs

- Website: https://relevedecompte.fr/
- Server URL: https://relevedecompte.fr/mcp

Logo is the Relevé de Compte logo from the vendor's plugin submission.

## License

MIT
