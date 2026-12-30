# Templates

Proven layouts for the sheets people ask for most. Adapt the tickers, columns and sizes to the request. In every template, inputs (tickers, dates, settings) live in their own cells and formulas reference them. Row 1 is the header row. Copy a row's formulas down for more instruments.

## 1. Portfolio tracker (Yahoo)

Inputs: ticker in A, quantity in B, average cost in C.

| Col | Header | Row 2 formula |
| --- | --- | --- |
| A | Ticker | `AAPL` (input) |
| B | Quantity | `10` (input) |
| C | Avg cost | `150` (input) |
| D | Name | `=EPF.Yahoo.Name($A2)` |
| E | Currency | `=EPF.Yahoo.Currency($A2)` |
| F | Price | `=EPF.Yahoo.Price($A2)` |
| G | Day % | `=EPF.Yahoo.DayChangePercent($A2)/100` |
| H | Market value | `=B2*F2` |
| I | Cost | `=B2*C2` |
| J | P&L | `=H2-I2` |
| K | P&L % | `=IF(I2=0,"",J2/I2)` |
| L | Day P&L | `=B2*EPF.Yahoo.DayChange($A2)` |

Format G and K as %: `DayChangePercent` returns a percentage number (1.2 = 1.2%), hence the `/100`, while K is already a decimal. Add a totals row with `SUM` over H, I, J and L, and a portfolio weight column `=H2/SUM(H:H)`. For mixed currencies, add an FX column that converts to the base currency, for example `=IF(E2="USD",1,EPF.Yahoo.Price(E2&"USD=X"))`, and multiply the value columns by it. Note: London (`.L`) prices are often in pence (GBp).

## 2. Dividend tracker (Yahoo)

Inputs: ticker in A, shares in B.

| Col | Header | Row 2 formula |
| --- | --- | --- |
| C | Price | `=EPF.Yahoo.Price($A2)` |
| D | Annual dividend per share | `=EPF.Yahoo.TrailingAnnualDividendRate($A2)` |
| E | Forward annual dividend | `=EPF.Yahoo.ForwardAnnualDividendRate($A2)` |
| F | Yield | `=EPF.Yahoo.DividendYield($A2)` |
| G | Ex-dividend date | `=EPF.Yahoo.ExDividendDate($A2)` |
| H | Expected annual income | `=B2*E2` |

Format F as % (`DividendYield` returns a decimal, 0.004 = 0.4%).

On a second sheet, put a full payment history for one ticker: `=EPF.Yahoo.DividendsDatePeriod(Sheet1!A2,"1 Jan 2020",EPF.Dates.Now.Local(),"DESC",1)`, in an empty area because it spills.

## 3. Markets and FX dashboard (Yahoo)

One row per instrument, with the symbol in A and a display name in B:

| Instrument | Symbol |
| --- | --- |
| S&P 500 | `^GSPC` |
| Nasdaq Composite | `^IXIC` |
| FTSE 100 | `^FTSE` |
| DAX | `^GDAXI` |
| Nikkei 225 | `^N225` |
| EUR/USD | `EURUSD=X` |
| GBP/USD | `GBPUSD=X` |
| USD/JPY | `JPY=X` |
| Gold futures | `GC=F` |
| WTI crude futures | `CL=F` |
| Bitcoin | `BTC-USD` |

Columns: `=EPF.Yahoo.Price($A2)`, `=EPF.Yahoo.DayChange($A2)`, `=EPF.Yahoo.DayChangePercent($A2)`, `=EPF.Yahoo.DayLow($A2)`, `=EPF.Yahoo.DayHigh($A2)`, `=EPF.Yahoo.52WeekLow($A2)`, `=EPF.Yahoo.52WeekHigh($A2)`, `=EPF.Yahoo.MarketState($A2)`. `DayChangePercent` returns a percentage number (1.2 = 1.2%): divide it by 100 if you format the column as %. Add conditional formatting (green/red) on the % change column. For a currency conversion matrix, put currency codes across row 1 and down column A and use `=IF($A2=B$1,1,EPF.Yahoo.Price($A2&B$1&"=X"))`. Suggest Auto Refresh (ribbon) if the user wants it to keep updating.

## 4. Price history and technical analysis (Yahoo + TA)

1. Put the ticker in B1 (input) and the number of days in B2 (for example 250).
2. In A4, put `=EPF.Yahoo.HistoricDailyLookback(B1,B2,"ASC",1)`. It spills a header row, then Date, Open, High, Low, Close, Volume, oldest first (the TA formulas need ascending order).
3. Add the indicators against the Close and Date columns of the spilled data. Size the ranges to the rows actually returned: trading days are fewer than calendar days, so check where the data ends.
   - In H4: `=EPF.TA.SMA(E5:E254,A5:A254,50)` (50-day simple moving average; 2 columns: SMA, Date)
   - In K4: `=EPF.TA.RSI(E5:E254,A5:A254,14)` (2 columns: RSI, Date)
   - In N4: `=EPF.TA.BollingerBands(E5:E254,A5:A254,20,2)` (7 columns: SMA, Upper, Lower, PercentB, ZScore, Width, Date)
   - In V4: `=EPF.TA.MACD(E5:E254,A5:A254,12,26,9)` (6 columns: MACD, Signal, Histogram, FastEMA, SlowEMA, Date)
   Leave enough empty columns for each indicator's output, plus one gap column. Other widths: EMA, VWAP and ATR 2 columns (value, Date); Aroon 4 (AroonUp, AroonDown, Oscillator, Date); HeikinAshi 5 (Date, Open, High, Low, Close). Date is the last column for every TA formula except HeikinAshi. TA formulas spill no header row.
4. Chart Close with the SMA or Bollinger columns as a line chart.

For intraday data use `=EPF.Yahoo.HistoricDatePeriod(B1,"5 Minute",EPF.Dates.Now.Local()-5,EPF.Dates.Now.Local(),"ASC",1)` (5-minute data goes back 60 days, 1-minute 7 days; times are UTC).

## 5. Company fundamentals (Yahoo)

Ticker in B1. One column per period:

- Annual: header row `=YEAR(EPF.Dates.Now.Local())-1`, `-2`, `-3`, `-4` in C3:F3, rows such as `=EPF.Yahoo.AnnualRevenue($B$1,C$3)`, `=EPF.Yahoo.AnnualOperatingIncome($B$1,C$3)`. Use `references/yahoo-financials.md` for the exact row names (income statement, balance sheet, cash flow).
- Quarterly: headers 0 to 4 in C3:G3 (0 = latest), a date row `=EPF.Yahoo.QuarterlyDate($B$1,C$3)`, then `=EPF.Yahoo.QuarterlyRevenue($B$1,C$3)` and so on.
- Ratios block: `EPF.Yahoo.MarketCap`, `EPF.Yahoo.PERatio`, `EPF.Yahoo.PERatioForward`, `EPF.Yahoo.PEGRatio`, `EPF.Yahoo.Beta`, each with `$B$1`.

Check that every formula name you use appears in the reference file. The statements have many similarly named items.

## 6. Interactive Brokers live watchlist and portfolio (IB account, TWS/IB Gateway logged in and connected)

Watchlist, with symbol in A, currency in B, security type in C (STK, ETF stocks use STK) and exchange in D (`SMART`):

| Col | Header | Row 2 formula |
| --- | --- | --- |
| E | Bid | `=EPF.IB.Stream_MarketData_Symbol("BidPrice",$A2,$B2,$C2,$D2)` |
| F | Ask | `=EPF.IB.Stream_MarketData_Symbol("AskPrice",$A2,$B2,$C2,$D2)` |
| G | Last | `=EPF.IB.Stream_MarketData_Symbol("LastPrice",$A2,$B2,$C2,$D2)` |
| H | Prev close | `=EPF.IB.Stream_MarketData_Symbol("ClosePrice",$A2,$B2,$C2,$D2)` |
| I | Change % | `=IFERROR(G2/H2-1,"")` |
| J | Volume | `=EPF.IB.Stream_MarketData_Symbol("Volume",$A2,$B2,$C2,$D2)` |

Portfolio on its own sheet, in A1: `=EPF.IB.Stream_Portfolio("Symbol,SecType,Position,AvCost,Value,DailyPnL,UnrealizedPnL,RealizedPnL","","UnrealizedPnL","DESC")`. It spills one row per position and updates in real time. Remind the user that each streaming cell uses one of IB's market data lines (about 100 by default), and that data needs the matching IB market data subscriptions (otherwise use the `Delayed*` fields).

## 7. Interactive Brokers option Greeks grid (IB account, TWS/IB Gateway connected)

Inputs: underlying in B1 (`SPY`), expiry in B2 as text `"20271217"`, currency in B3 (`USD`). Strikes down column A from row 6. Calls on the left, puts on the right:

- Call delta: `=EPF.IB.Stream_MarketData("ModelDelta",$B$1,"OPT",$B$3,"SMART",,$B$2,$A6,,"C")`
- Call IV: same with `"ModelIV"`. Call price: `"ModelOptPrice"` or `"BidPrice"`/`"AskPrice"`.
- Put columns: same formulas with `"P"`.
- Underlying price in B4: `=EPF.IB.Stream_MarketData_Symbol("LastPrice",$B$1,$B$3,"STK","SMART")`

Mention that US options need the OPRA subscription in IB. The add-in's Configuration Pane can also insert a full chain for them (Interactive Brokers > Market Data > Option Chains).

Without IB, a delayed Yahoo chain is `=EPF.Yahoo.OptionsChain.ExpiryDates("SPY")` (pick one into a cell) and then `=EPF.Yahoo.OptionsChain.Straddle("SPY",B2)`. Theoretical values can come from `EPF.BlackScholes.*` (see `references/analytics.md`).

## 8. Macro dashboard (FRED)

Series ids in A: `DGS2` (2-year Treasury), `DGS10` (10-year Treasury), `T10Y2Y` (10y-2y spread), `FEDFUNDS`, `CPIAUCSL` (CPI), `UNRATE`, `PAYEMS` (payrolls), `GDP`.

| Col | Header | Row 2 formula |
| --- | --- | --- |
| B | Latest date | `=EPF.FRED.LatestDate($A2)` |
| C | Latest value | `=EPF.FRED.Last($A2)` |
| D | Change | `=EPF.FRED.Last.Change($A2)` |
| E | % change year ago | `=EPF.FRED.Last.PercentChange.YearAgo($A2)` |

For a chart, spill a series on another sheet: `=EPF.FRED.HistoricLookback("DGS10",500,"ASC",FALSE)`. Format the LatestDate column as a date. `PercentChange` formulas, and rate series such as `DGS10` or `UNRATE`, return percentage numbers (3.1 = 3.1%), so leave those cells as plain numbers or divide by 100 before formatting as %.

## 9. IG monitor (IG account and API key set up in the add-in)

Epics in A, for example `CS.D.EURUSD.TODAY.IP`, `IX.D.SPTRD.DAILY.IP` (US 500), `CS.D.USCGC.TODAY.IP` (spot gold). Find epics in the add-in's IG search or with `=EPF.IG.Epic("US","AAPL","DFB")`.

| Col | Header | Row 2 formula |
| --- | --- | --- |
| B | Name | `=EPF.IG.Name($A2)` |
| C | Bid | `=EPF.IG.Stream.Bid($A2)` |
| D | Offer | `=EPF.IG.Stream.Offer($A2)` |
| E | Change % | `=EPF.IG.Stream.ChangePercent($A2)` |
| F | Market id | `=EPF.IG.MarketID($A2)` |
| G | Clients long % | `=EPF.IG.SentimentLong($F2)` |
| H | Clients short % | `=EPF.IG.SentimentShort($F2)` |

Streaming needs Start Streaming on the ribbon, and each epic added to the subscribed list in the Configuration Pane (max 40). For instruments that can't stream (most shares), use `EPF.IG.Bid` / `EPF.IG.Offer` instead. Change % and client sentiment come back as percentage numbers (65 = 65%), so leave them as plain numbers or divide by 100 before formatting as %. An account summary block can use `EPF.IG.Stream.Account.Funds()`, `EPF.IG.Stream.Account.PNL()` and `EPF.IG.Stream.Account.Margin()`.

To show how sentiment has changed, put one market's history on its own sheet, with the epic in B1 and the number of days in B2, and this in A4: `=EPF.IG.SentimentHistoricDailyLookback($B$1,$B$2,"ASC",1)`. It takes the epic, not the market id, and spills 10 columns: Date, EpicCode, CloseLong, CloseShort, OpenLong, OpenShort, HighLong, HighShort, LowLong, LowShort. Chart CloseLong (column C) against Date. `EPF.IG.SentimentHistoricHourlyLookback` does the same by the hour, but only its CloseLong and CloseShort columns apply. Dates come back as text; use `VALUE()` to turn them into Excel dates. This needs a paid subscription (it isn't in the free trial) but no IG account, and covers only the [markets listed in the User Guide](https://www.excelpricefeed.com/userguide/historical-client-sentiment-market-codes-ig-index).
