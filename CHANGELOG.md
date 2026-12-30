# Changelog

What changed in each version of the Excel Price Feed skill. Versions follow [semantic versioning](https://semver.org).
ZIPs are on the [releases page](https://github.com/Coderun-Technologies/excelpricefeed-skill/releases), from 0.2.1 onwards.

## 1.2.0 - 2026-12-30

- Added a reference for the 46 Yahoo Finance and IG functions made for VBA, so Claude can write macros that fetch market data.
  The functions that place, close or delete orders are left out.

## 1.1.0 - 2026-12-29

- Added the three IG historical client sentiment formulas: daily, hourly and between two dates. They need a paid
  subscription and an up-to-date add-in, but no IG account.
- The IG monitor template shows how to lay out and chart sentiment history.
- Corrected the free trial description: it includes everything except IG historical client sentiment.

## 1.0.0 - 2026-12-22

First public version.

- The plugin's support link opens the [setup guide for Claude](https://www.excelpricefeed.com/userguide/claude-skill-setup).
- No changes to the instructions or formula reference since 0.3.0.

## 0.3.0 - 2026-12-21

- Questions about which plan you need, and what it costs, now link to the [Pricing page](https://www.excelpricefeed.com/pricing).

## 0.2.3 - 2026-12-21

- Display name is now "Excel Price Feed by Coderun".
- The plugin moved to `plugins/excel-price-feed/`. The install commands are the same.

## 0.2.2 - 2026-12-15

- More formulas in the reference have a real example.

## 0.2.1 - 2026-12-13

- Corrected which arguments are optional in some FRED and Yahoo formulas.

## 0.2.0 - 2026-12-13

- Added a version number to the skill.

## 0.1.0 - 2026-12-12

First version, packaged as a Claude plugin.

- Instructions, spreadsheet templates and a formula reference for Yahoo Finance, Interactive Brokers, IG, EODHD, FRED,
  technical indicators, option pricing and utilities.
