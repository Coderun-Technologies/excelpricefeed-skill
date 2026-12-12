# Excel Price Feed skill

A Claude skill for building live market-data spreadsheets with [Excel Price Feed](https://www.excelpricefeed.com),
the Windows Excel add-in that adds `=EPF.` formulas for live and historical prices, fundamentals, FX, options, FRED,
Interactive Brokers and IG data.

## Layout

```
.claude-plugin/plugin.json      Plugin manifest (stub)
skills/excel-price-feed/
  SKILL.md                      Instructions Claude reads first
  templates.md                  Spreadsheet layouts
  references/*.md               Formula reference, one file per data source (generated)
```

## Install

- **Claude.ai / Claude Desktop:** zip the `skills/excel-price-feed` folder and upload it under Settings > Capabilities > Skills.
- **Claude Code:** copy `skills/excel-price-feed` into `~/.claude/skills/`, or install this repo as a plugin.

## Updating the formula reference

Do not edit `skills/excel-price-feed/references/*.md` by hand. They are generated from the formula catalog by
`epf-mcp/scripts/build-skill.mjs` in the `excelpricefeed-web` repo, which reads the add-in source and the User Guide.
See `epf-mcp/MAINTAINING.md` there. `SKILL.md` and `templates.md` are written by hand and are edited here.

The MCP server that lets Claude read and write the workbook lives in the `excelpricefeed-addin-win` repo.

## Licence

MIT, see [LICENSE](LICENSE).
