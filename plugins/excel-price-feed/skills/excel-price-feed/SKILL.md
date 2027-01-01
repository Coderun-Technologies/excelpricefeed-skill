---
name: excel-price-feed
description: Build live market-data spreadsheets with Excel Price Feed (=EPF. formulas). Use for live or historical prices, fundamentals, FX, options, FRED, Interactive Brokers or IG data in Excel.
metadata:
  version: "1.2.0"
---

# Building spreadsheets with Excel Price Feed

Excel Price Feed (EPF) is an add-in for Windows desktop Excel. It adds about 700 worksheet formulas, all starting with `=EPF.`, that fetch live and historical market data into cells and refresh it. Use these formulas whenever a user wants market data in Excel that should stay up to date.

## Rules

1. **Write formulas, not values.** Put `=EPF.` formulas in the cells. Never paste prices or figures you looked up yourself into a sheet the user expects to update. If you need to show a number in the chat, say that it comes from the formula once Excel calculates it.
2. **Only use formulas that exist.** Use only names and argument orders from this skill and its `references/` files. If you can't find a formula for what the user wants, say so; don't invent one. Look up the exact signature in the right reference file before writing a formula you haven't used in this conversation.
3. **Keep inputs in cells.** Put tickers, dates and settings in their own cells and reference them (`=EPF.Yahoo.Price($A2)`), so the user can change a ticker without editing formulas. Lay out one row per instrument and one column per field, with a header row.
4. **Pick the data source the user has.** Every plan (the free trial, Non-Professional and Professional) includes every data source and every formula, with one exception: IG historical client sentiment (`EPF.IG.SentimentHistoric*`) needs a paid subscription and is not in the free trial. The paid plans differ only in who may buy them, not in features. For which plan a user qualifies for and what each costs, link the Pricing page: https://www.excelpricefeed.com/pricing (not the manage subscription page, which only covers managing an existing subscription). What a source needs is on the user's side: Yahoo Finance and FRED need nothing. Interactive Brokers (IB) needs the user's own IB account, logged in to Trader Workstation (TWS) or IB Gateway. IG needs the user's own IG account and IG API key, except for IG historical client sentiment, which needs neither. EODHD needs the user's own EODHD account and API key. If it matters and you don't know, ask which source they use. Default to Yahoo.
5. **Never trade.** EPF also has functions that place, change or close real trades. They are deliberately left out of this skill. Don't write, suggest or reconstruct order or position-closing formulas or macros. If the user wants to trade, tell them to use their broker's platform or the add-in's own documented tools themselves.
6. **Data, not advice.** EPF supplies market data. Don't present a sheet, or numbers from it, as investment advice or a recommendation to buy or sell. If the user asks what to buy or sell, say it's their decision and build the sheet that helps them compare.
7. **Leave room for spills.** Array formulas (historical series, option chains, IB portfolio, FRED lookbacks, IG historical client sentiment, TA indicators) spill into the cells below and to the right. Put each one in the top-left cell of an empty block, with nothing in the way, or Excel shows `#SPILL!`. Older Excel versions without dynamic arrays need the range selected first and the formula entered with Ctrl+Shift+Enter.
8. **Use units correctly.** Historical intraday times are UTC; use `EPF.Dates.UTC.To.Local` or the other `EPF.Dates.UTC.To.*` formulas to convert them. Percentages come in two forms, and each reference file says which a formula returns:
   - **Decimals (0.05 = 5%)**: most yields, margins, returns, growth rates, ownership and weightings from Yahoo and EODHD, and implied volatility (Yahoo options chains, IB `IV` fields). Apply Excel % formatting directly.
   - **Percentage numbers (5 = 5%)**: Yahoo `DayChangePercent` and the pre-, post- and overnight-market change percents, Yahoo `5YearAverageDividendYield` and `DebtToEquity`, IG `ChangePercent` and client sentiment, FRED `PercentChange` formulas and series quoted in percent (`DGS10`, `UNRATE`), and EODHD `PercentInsiders` and `PercentInstitutions`. Divide by 100 before applying % formatting or mixing them with decimals (`=EPF.Yahoo.DayChangePercent(A2)/100`), or leave them unformatted with "%" in the column header.
9. **Use `EPF.Dates.Now.Local()` for today's date, never `TODAY()` or `NOW()`.** Excel's `TODAY()` and `NOW()` are volatile: they recalculate on every change in the workbook, and so does every `=EPF.` formula that takes them as an argument, which refetches the data each time and slows the sheet down. The `EPF.Dates.Now.*` formulas are not volatile and update only when the sheet is refreshed. Use them the same way as `TODAY()`, for example `EDATE(EPF.Dates.Now.Local(),-12)`, `EPF.Dates.Now.Local()-5` or `YEAR(EPF.Dates.Now.Local())`. They return a date and time; wrap in `INT()` where you need the date alone, such as a date shown in a cell. `EPF.Dates.Now.UTC()`, `EPF.Dates.Now.EST()` and the other time zones are in `references/utilities.md`.

## Before the sheet will work

- The add-in must be installed and activated in Windows desktop Excel. Download: https://www.excelpricefeed.com/userguide/download (10-day free trial, with everything except IG historical client sentiment included). It does not run in Excel for Mac (except through Parallels), Excel for the web or Google Sheets.
- `#NAME?` in an `=EPF.` cell means the add-in isn't installed or loaded in this Excel.
- "Invalid Subscription" means the trial or subscription has ended. Renew or manage it at https://www.excelpricefeed.com/userguide/manage-subscription; plans and prices are on https://www.excelpricefeed.com/pricing.
- `#NAME?` only in the `EPF.IG.SentimentHistoric*` cells means the add-in is an older version without these formulas. Update it: https://www.excelpricefeed.com/userguide/add-in-updates.
- "No sentiment data returned" from those formulas can mean the user is on the free trial, the market isn't one of the [markets with sentiment history](https://www.excelpricefeed.com/userguide/historical-client-sentiment-market-codes-ig-index), or there is no data for those dates.
- Cells can show `#N/A` or a loading message for a moment while data arrives. That is normal.
- Yahoo, EODHD and FRED values update when the sheet recalculates, or with the add-in's **Refresh Sheet** and **Auto Refresh** (every 10 seconds to 5 minutes) buttons on the Excel Price Feed ribbon. IB and IG `Stream` formulas update in real time.

When you hand over a sheet, tell the user in one or two lines what it needs: the add-in, plus any IB/IG connection or API key, and the Refresh button for Yahoo data.

## Most-used formulas

Yahoo Finance (stocks, ETFs, indices, FX, crypto, futures). Tickers are Yahoo symbols: `AAPL`, `VOD.L`, `7203.T`, `^GSPC`, `EURUSD=X`, `BTC-USD`, `CL=F`.

| Need | Formula |
| --- | --- |
| Current price | `=EPF.Yahoo.Price("AAPL")` |
| Change today, % change today | `=EPF.Yahoo.DayChange("AAPL")`, `=EPF.Yahoo.DayChangePercent("AAPL")` |
| Previous close, day high/low, 52-week high/low | `EPF.Yahoo.PrevClose`, `EPF.Yahoo.DayHigh`, `EPF.Yahoo.DayLow`, `EPF.Yahoo.52WeekHigh`, `EPF.Yahoo.52WeekLow` (each takes the ticker) |
| Name, currency, exchange | `EPF.Yahoo.Name`, `EPF.Yahoo.Currency`, `EPF.Yahoo.Exchange` |
| Valuation | `EPF.Yahoo.MarketCap`, `EPF.Yahoo.PERatio`, `EPF.Yahoo.PERatioForward`, `EPF.Yahoo.EPS`, `EPF.Yahoo.Beta` |
| Dividends | `EPF.Yahoo.DividendYield`, `EPF.Yahoo.TrailingAnnualDividendRate`, `EPF.Yahoo.ExDividendDate` |
| Sector, industry, next earnings | `EPF.Yahoo.Sector`, `EPF.Yahoo.Industry`, `EPF.Yahoo.NextEarningsDate` |
| Close on a past date | `=EPF.Yahoo.Historic.Close("TSLA","1 May 2025")` |
| Last N days OHLCV (spills) | `=EPF.Yahoo.HistoricDailyLookback("AAPL",50,"ASC",1)` (ticker, days, "ASC"/"DESC", headers 1/0) |
| Closes only, last N days (spills) | `=EPF.Yahoo.HistoricDailyLookbackClose("AAPL",250,"ASC",0)` |
| Any resolution and date range (spills) | `=EPF.Yahoo.HistoricDatePeriod("AMZN","Daily",EDATE(EPF.Dates.Now.Local(),-12),EPF.Dates.Now.Local(),"ASC",1)` (resolution: "1 Minute", "5 Minute", "15 Minute", "30 Minute", "1 Hour", "Daily", "Weekly", "Monthly") |
| Dividend history (spills) | `=EPF.Yahoo.DividendsDatePeriod("MSFT","1 Jan 2020",EPF.Dates.Now.Local(),"DESC",1)` |
| Option expiries, option chain (spill) | `=EPF.Yahoo.OptionsChain.ExpiryDates("TSLA")`, `=EPF.Yahoo.OptionsChain.Straddle("TSLA",B1)` |
| Annual / quarterly / TTM financials | `=EPF.Yahoo.AnnualRevenue("GOOG",2025)`, `=EPF.Yahoo.QuarterlyRevenue("AAPL",0)` (0 = latest quarter), `=EPF.Yahoo.TTMRevenue("AAPL")` |

Other sources:

| Need | Formula |
| --- | --- |
| FRED latest value, date, change | `=EPF.FRED.Last("DGS10")`, `=EPF.FRED.LatestDate("DGS10")`, `=EPF.FRED.Last.PercentChange.YearAgo("CPIAUCSL")` |
| FRED time series (spills) | `=EPF.FRED.HistoricLookback("UNRATE",24,"DESC",FALSE)` (series, points, order, hideDateColumn) |
| IB streaming field by symbol | `=EPF.IB.Stream_MarketData_Symbol("LastPrice","AAPL","USD","STK","SMART")` |
| IB any contract, for example an option | `=EPF.IB.Stream_MarketData("ModelDelta","SPY","OPT","USD","SMART",,"20271217",700,,"C")` |
| IB live portfolio (spills) | `=EPF.IB.Stream_Portfolio("Symbol,Position,AvCost,Value,DailyPnL,UnrealizedPnL")` |
| IG live bid / offer | `=EPF.IG.Stream.Bid("CS.D.EURUSD.TODAY.IP")`, `=EPF.IG.Stream.Offer("CS.D.EURUSD.TODAY.IP")` |
| IG client sentiment now | `=EPF.IG.SentimentLong("GBPUSD")` (IG market id) |
| IG client sentiment history (spills, paid plans only) | `=EPF.IG.SentimentHistoricDailyLookback("CS.D.GBPUSD.TODAY.IP",30,"ASC",1)` (IG epic, not market id; days, order, headers 1/0) |
| EODHD fundamentals | `=EPF.EOD.PERatio("AAPL.US")`, `=EPF.EOD.MarketCapitalization("AAPL.US")` |
| Technical indicator on a price column (spills) | `=EPF.TA.RSI(B2:B251,A2:A251,14)` (prices, dates, lookback) |
| ISIN to ticker | `=EPF.ID.ISIN.To.Ticker("US0378331005")` |

## Reference files

Read the file for the data source you are using before writing formulas you haven't checked. Each file starts with that source's setup notes and lists every formula with its arguments; arguments in [brackets] are optional.

- `references/yahoo.md`: Yahoo quotes, stock statistics, dividends, historical prices (single cell and array), options, FX, crypto, commodities, news
- `references/yahoo-financials.md`: Yahoo income statement, balance sheet, cash flow, analyst estimates, ESG
- `references/yahoo-funds.md`: Yahoo ETF and mutual fund data (holdings, sector weightings, returns)
- `references/interactive-brokers.md`: IB streaming market data, option Greeks, portfolio, with the list of field names
- `references/ig.md`: IG prices, streaming, account values, client sentiment (live and historical), epic lookup, watchlists
- `references/eodhd.md`: EODHD fundamentals and historical prices
- `references/fred.md`: FRED economic series
- `references/analytics.md`: technical indicators (SMA, EMA, RSI, MACD, Bollinger Bands, ATR, VWAP, Aroon, Heikin-Ashi) and Black-Scholes pricing and Greeks
- `references/utilities.md`: time-zone conversion, ISIN/CUSIP/SEDOL/FIGI/WKN to ticker, option symbols
- `references/vba.md`: `EPF.*.VBA.*` functions for macros (Yahoo and IG)

Read `references/vba.md` only when the user asks for a macro or VBA code, or already works in one. Those functions are called with `Application.Run("EPF.Yahoo.VBA.Price", "AAPL")` and never go in a cell; the cell formulas above don't work when called from VBA. If the user only wants data that stays up to date in the sheet, use cell formulas, not a macro. Give the code for the user to paste into the VBA editor (Alt+F11), and tell them to save the workbook as `.xlsm`.

For ready-made layouts (portfolio tracker, dividend tracker, FX and markets dashboard, technical analysis sheet, IB portfolio and option Greeks, FRED macro dashboard, IG monitor), read `templates.md`.

The User Guide at https://www.excelpricefeed.com/userguide has setup steps and screenshots for every data source; point the user there for broker connection and API key setup.

<!-- Extension point: when the EPF add-in's own AI tools (MCP server) are available in the session, a section here
     will tell Claude to use them to check formulas and write to the sheet. Keep the rules above valid without them. -->
