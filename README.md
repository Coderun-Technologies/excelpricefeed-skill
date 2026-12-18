# Excel Price Feed skill

A Claude skill for building live market-data spreadsheets with [Excel Price Feed](https://www.excelpricefeed.com),
the Windows Excel add-in that adds `=EPF.` formulas for live and historical prices, fundamentals, FX, options, FRED,
Interactive Brokers and IG data.

## Layout

```
.claude-plugin/marketplace.json    Marketplace file, so this repo can be added as a plugin marketplace
plugins/excel-price-feed/          The plugin, the folder that is submitted to the Claude directory
  .claude-plugin/plugin.json       Plugin manifest (name, version, links for the Claude directory listing)
  .claude-plugin/icon.png          Icon for the Claude directory listing
  skills/excel-price-feed/
    SKILL.md                       Instructions Claude reads first
    templates.md                   Spreadsheet layouts
    references/*.md                Formula reference, one file per data source (generated)
  README.md, LICENSE               Shown with the plugin
scripts/version.mjs                Reads, bumps and checks the version (see Versioning)
.github/workflows/                 Version check on PRs; publishes the skill ZIP as a release (see Releasing)
```

The plugin sits in its own folder because the Claude directory only accepts Markdown, text, JSON, YAML and images
from organizations that are not Verified, and rejects `CLAUDE.md`. Scripts, workflows and `CLAUDE.md` stay at the repo
root, outside the folder that is submitted. Keep it that way: put only Markdown, JSON and images in
`plugins/excel-price-feed/`, and never a command that runs a file.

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
  download `excel-price-feed-skill.zip` from the [latest release](https://github.com/Coderun-Technologies/excelpricefeed-skill/releases/latest)
  and upload it under Settings > Capabilities > Skills.

While this repo is private, only people with access to it can install from it.

## Versioning

The version (semver, `x.y.z`) is kept in two places that must match:

- `version` in `plugins/excel-price-feed/.claude-plugin/plugin.json`, the source of truth. Claude Code users stay on their installed copy until it changes.
- `metadata.version` in the frontmatter of `plugins/excel-price-feed/skills/excel-price-feed/SKILL.md`. This copy travels inside the uploaded ZIP,
  so anyone can tell which version a claude.ai skill is.

Change it only with `node scripts/version.mjs`, which updates both files:

```
node scripts/version.mjs                 # print the version
node scripts/version.mjs bump patch      # 0.2.0 -> 0.2.1
node scripts/version.mjs bump minor      # 0.2.1 -> 0.3.0
node scripts/version.mjs set 1.0.0
```

When to bump what:

- **Patch:** the regenerate workflow in `excelpricefeed-web` bumps it itself in each `automation/regenerate-references` PR.
  Use it by hand only for small fixes.
- **Minor:** in your PR, whenever you change `SKILL.md`, `templates.md` or add a data source.
- **Major:** never automatic. Someone sets it on purpose in a PR. We stay on `0.x` until the public release, which is `1.0.0`.

The **Version check** workflow fails a PR when the two files disagree, or when it changes the plugin's `skills/` without raising the
version above `master`'s.

## Releasing

### Skill ZIP (GitHub Releases)

The **Release skill ZIP** workflow (`.github/workflows/release.yml`) publishes a GitHub release whenever the plugin's `skills/` or
`plugin.json` changes on `master` with a version that has no release yet. You can also run it from the Actions tab.
Release `v<version>` attaches two copies of the same ZIP (the `excel-price-feed` folder at the ZIP root):

- `excel-price-feed-skill-<version>.zip`, the versioned copy;
- `excel-price-feed-skill.zip`, a fixed name, so that
  https://github.com/Coderun-Technologies/excelpricefeed-skill/releases/latest/download/excel-price-feed-skill.zip
  always serves the newest version.

The website's `https://www.excelpricefeed.com/download/excel-price-feed-skill.zip` redirects to that link (a rule in
`Web.config` in `excelpricefeed-web`). Link to the excelpricefeed.com address, keep the fixed asset name, and don't
mark these releases as pre-releases, since `releases/latest` skips them. The links only work for everyone once this
repo is public.

### Plugin and directory listing

1. Make sure the version is bumped (see Versioning).
2. Run `claude plugin validate --strict plugins/excel-price-feed` and `claude plugin validate --strict .` from the repo
   root. Both should print `Validation passed`.
3. To submit or update the directory listing, use the developer portal at https://claude.ai/directory/manage
   (see https://code.claude.com/docs/en/plugins/publish) and submit the `plugins/excel-price-feed` folder, not the
   repo root. The portal runs extra checks that the CLI does not.

`.mcp.json` pointing at the remote MCP server will be added to `plugins/excel-price-feed/` once that server exists.

## Updating the formula reference

Do not edit `plugins/excel-price-feed/skills/excel-price-feed/references/*.md` by hand. They are generated from the formula catalog by
`epf-mcp/scripts/build-skill.mjs` in the `excelpricefeed-web` repo, which reads the add-in source and the User Guide.
See `epf-mcp/MAINTAINING.md` there. `SKILL.md` and `templates.md` are written by hand and are edited here.

The MCP server that lets Claude read and write the workbook lives in the `excelpricefeed-addin-win` repo.

## Licence

MIT, see [LICENSE](LICENSE).
