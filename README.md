# Excel Price Feed skill

A Claude skill for building live market-data spreadsheets with [Excel Price Feed](https://www.excelpricefeed.com),
the Windows Excel add-in that adds `=EPF.` formulas for live and historical prices, fundamentals, FX, options, FRED,
Interactive Brokers and IG data.

## What it does

Ask Claude for a spreadsheet in plain words, for example "Build a watchlist for AAPL, MSFT and VOD.L with price, % change
today and dividend yield". Claude uses the skill to:

- write live `=EPF.` formulas instead of pasting prices, using only formulas that exist in the add-in;
- lay out the sheet, with templates for portfolio and dividend trackers, FX and markets dashboards, technical analysis,
  Interactive Brokers portfolios and option Greeks, FRED macro data and IG prices;
- write VBA macros that fetch Yahoo Finance and IG data, if you ask for one;
- tell you what the sheet needs before it will work, such as a broker connection or an API key.

What it doesn't do:

- **Fetch data itself.** The Excel Price Feed add-in does that, once the formulas are in Excel.
- **Trade.** The add-in's functions that place, change or close trades are left out on purpose.
- **Give investment advice.** It builds the sheet; the decisions are yours.

## Requirements

- Microsoft Excel for Windows (desktop) with the [Excel Price Feed add-in](https://www.excelpricefeed.com/userguide/download)
  installed. There is a 10-day free trial, and every plan includes every formula and data source. It doesn't run in Excel for
  the web, Google Sheets or Excel for Mac, except [through Parallels](https://www.excelpricefeed.com/userguide/parallels-for-mac).
- A Claude account, or Claude Code. The [setup guide](https://www.excelpricefeed.com/userguide/claude-skill-setup) lists the
  Claude settings the skill needs.
- For some data sources, your own account:

| Data source | What you need |
| --- | --- |
| Yahoo Finance, FRED | Nothing |
| Interactive Brokers | An IB account, logged in to Trader Workstation or IB Gateway |
| IG | An IG account and an IG API key |
| EODHD | An EODHD account and API key |

## Install

### Claude.ai, Claude Desktop, Cowork and Claude for Excel

Add **Excel Price Feed by Coderun** from Claude's plugin directory: click **Plugins** in the Claude sidebar, open **Discover**, search
for "Excel Price Feed" and click **Add**. New versions reach you automatically. The directory is available on Pro, Max, Team and
Enterprise plans.

If you don't have the directory, for example on the Free plan, download
[excel-price-feed-skill.zip](https://www.excelpricefeed.com/download/excel-price-feed-skill.zip) and upload it in Claude. You
need to repeat this to get a new version.

The [setup guide](https://www.excelpricefeed.com/userguide/claude-skill-setup) has the steps for both, and how to remove an older copy.

### Claude Code

If you added the plugin from the directory, Claude Code gets it when you sign in with the same account. Otherwise, inside a
session run:

```
/plugin install excel-price-feed --marketplace coderun-technologies/excelpricefeed-skill
```

or from your shell:

```
claude plugin marketplace add coderun-technologies/excelpricefeed-skill
claude plugin install excel-price-feed@excelpricefeed
```

The newest version on GitHub can be ahead of the one in the directory, because each new version is reviewed before it is listed.

## Support and feedback

- Setup help: the [setup guide](https://www.excelpricefeed.com/userguide/claude-skill-setup) and
  [Troubleshooting](https://www.excelpricefeed.com/userguide/troubleshooting).
- Questions about the add-in, its data or your subscription: the [Support Forum](https://groups.google.com/g/excel-price-feed).
- A wrong formula, link or layout from the skill: [open an issue](https://github.com/Coderun-Technologies/excelpricefeed-skill/issues)
  with your prompt, what Claude wrote and what you expected. Don't include API keys or account details.

## Contributing

We don't take outside pull requests. If something is wrong or missing, please
[open an issue](https://github.com/Coderun-Technologies/excelpricefeed-skill/issues/new/choose) and we'll make the change
ourselves. See [CONTRIBUTING.md](CONTRIBUTING.md), and [SECURITY.md](SECURITY.md) for security problems.
The rest of this page is for the people who maintain the skill.

## Layout

```
.claude-plugin/marketplace.json    Marketplace file, so this repo can be added as a plugin marketplace
plugins/excel-price-feed/          The plugin, the folder that is submitted to the Claude directory
  .claude-plugin/plugin.json       Plugin manifest (name, version, links for the Claude directory listing)
  .claude-plugin/icon.png          Icon for the Claude directory listing
  skills/excel-price-feed/
    SKILL.md                       Instructions Claude reads first
    templates.md                   Spreadsheet layouts
    references/*.md                Formula reference, one file per data source, plus VBA (generated)
  README.md, LICENSE               Shown with the plugin
CHANGELOG.md                       What changed in each version
CONTRIBUTING.md, SECURITY.md       How to report problems
.github/ISSUE_TEMPLATE/            Forms for new issues
scripts/version.mjs                Reads, bumps and checks the version (see Versioning)
.github/workflows/                 Version check on PRs; publishes the skill ZIP as a release (see Releasing)
```

The plugin sits in its own folder because the Claude directory only accepts Markdown, text, JSON, YAML and images
from organizations that are not Verified, and rejects `CLAUDE.md`. Scripts, workflows and `CLAUDE.md` stay at the repo
root, outside the folder that is submitted. Keep it that way: put only Markdown, JSON and images in
`plugins/excel-price-feed/`, and never a command that runs a file.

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

- **Patch:** our automation bumps it itself in each `automation/regenerate-references` PR.
  Use it by hand only for small fixes.
- **Minor:** in your PR, whenever you change `SKILL.md`, `templates.md` or add a data source.
- **Major:** never automatic. Someone sets it on purpose in a PR. `1.0.0` is the first public release.

The **Version check** workflow fails a PR when the two files disagree, or when it changes the plugin's `skills/` without raising the
version above `master`'s.

## Releasing

1. **Bump the version** in the pull request (see Versioning).
2. **Update the changelog:** add an entry for the new version at the top of [CHANGELOG.md](CHANGELOG.md), with a heading in the
   form `## x.y.z - YYYY-MM-DD`. The release notes are taken from it.
3. **Validate:** run these from the repo root. All three should pass.

   ```
   node scripts/version.mjs check origin/master
   claude plugin validate --strict .
   claude plugin validate --strict --profile directory plugins/excel-price-feed
   ```

4. **Tag and release:** merge to `master`. The release workflow creates the tag `v<version>` and the GitHub release with the
   ZIP, so don't create either by hand. Check that the new version is on the
   [releases page](https://github.com/Coderun-Technologies/excelpricefeed-skill/releases).
5. **Update the directory:** merge `master` into `production`. Then open the plugin in the
   [developer portal](https://claude.ai/directory/manage), select **Check for new commits**, wait until the new version has
   passed its checks, and publish it. The portal runs extra checks that the command line doesn't. See
   [Submit your plugin](https://claude.com/docs/plugins/submit).

Pull requests from the regenerate automation bump the version themselves and have no changelog entry. Add one before merging if
the change matters to users; otherwise the release notes list the merged pull requests.

### Skill ZIP (GitHub Releases)

The **Release skill ZIP** workflow (`.github/workflows/release.yml`) publishes a GitHub release whenever the plugin's `skills/` or
`plugin.json` changes on `master` with a version that has no release yet. You can also run it from the Actions tab.
Release `v<version>` attaches two copies of the same ZIP (the `excel-price-feed` folder at the ZIP root):

- `excel-price-feed-skill-<version>.zip`, the versioned copy;
- `excel-price-feed-skill.zip`, a fixed name, so that
  https://github.com/Coderun-Technologies/excelpricefeed-skill/releases/latest/download/excel-price-feed-skill.zip
  always serves the newest version.

The website's `https://www.excelpricefeed.com/download/excel-price-feed-skill.zip` redirects to that link.
Link to the excelpricefeed.com address, keep the fixed asset name, and don't mark these releases as pre-releases, since
`releases/latest` skips them.

### Directory submission

The plugin is submitted as the `plugins/excel-price-feed` folder, not the repo root.
`.mcp.json` pointing at the remote MCP server will be added to `plugins/excel-price-feed/` once that server exists.

## Updating the formula reference

Do not edit `plugins/excel-price-feed/skills/excel-price-feed/references/*.md` by hand. They are generated from the
add-in's source code and the [User Guide](https://www.excelpricefeed.com/userguide) by an automated job, which opens a pull request
here from the `automation/regenerate-references` branch when something changes. The generator is in a private Coderun
repository, so if a formula, description or link is wrong, open an issue and we will fix it at the source.

`SKILL.md` and `templates.md` are written by hand and are edited here.

## Licence

MIT, see [LICENSE](LICENSE).
