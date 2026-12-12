# Excel Price Feed skill

A Claude skill for building live market-data spreadsheets with [Excel Price Feed](https://www.excelpricefeed.com),
the Windows Excel add-in that adds `=EPF.` formulas for live and historical prices, fundamentals, FX, options, FRED,
Interactive Brokers and IG data.

## Layout

```
.claude-plugin/plugin.json      Plugin manifest (name, version, links for the Claude directory listing)
.claude-plugin/marketplace.json Marketplace file, so this repo can be added as a plugin marketplace
assets/icon.png                 Icon for the Claude directory listing
skills/excel-price-feed/
  SKILL.md                      Instructions Claude reads first
  templates.md                  Spreadsheet layouts
  references/*.md               Formula reference, one file per data source (generated)
```

## Install

- **Claude Code:** inside a session run

  ```
  /plugin install excel-price-feed --marketplace coderun-technologies/excelpricefeed-skill
  ```

  or from your shell:

  ```
  claude plugin marketplace add coderun-technologies/excelpricefeed-skill
  claude plugin install excel-price-feed@excelpricefeed
  ```

- **Claude.ai / Claude Desktop / Cowork:** once the plugin is listed in the Claude directory, add it from there. Until then,
  zip the `skills/excel-price-feed` folder and upload it under Settings > Capabilities > Skills.

While this repo is private, only people with access to it can install from it.

## Releasing

1. Bump `version` in `.claude-plugin/plugin.json` (users stay on the old copy until it changes).
2. Run `claude plugin validate --strict .` from the repo root. It should print `Validation passed`.
3. To submit or update the directory listing, use the developer portal at https://claude.ai/directory/manage
   (see https://code.claude.com/docs/en/plugins/publish). The portal runs extra checks that the CLI does not.

`.mcp.json` pointing at the remote MCP server will be added here once that server exists.

## Updating the formula reference

Do not edit `skills/excel-price-feed/references/*.md` by hand. They are generated from the formula catalog by
`epf-mcp/scripts/build-skill.mjs` in the `excelpricefeed-web` repo, which reads the add-in source and the User Guide.
See `epf-mcp/MAINTAINING.md` there. `SKILL.md` and `templates.md` are written by hand and are edited here.

The MCP server that lets Claude read and write the workbook lives in the `excelpricefeed-addin-win` repo.

## Licence

MIT, see [LICENSE](LICENSE).
