# Free trading widgets

One gold market clock and five calculators that you can put on any website. Plain HTML and a little JavaScript: no build step, no libraries, no cookies, no tracking.

| Widget | What it does |
|---|---|
| [Gold market clock](widgets/gold-market-hours.html) | Shows if gold is open and counts down to the next change, in the visitor's own time. 8 languages. |
| [Gold lot size calculator](widgets/gold-lot-size-calculator.html) | Account size, risk and stop in, XAUUSD lots out. |
| [Prop firm drawdown calculator](widgets/prop-firm-drawdown-calculator.html) | How much you can still lose today before the account is gone. |
| [Challenge odds calculator](widgets/prop-firm-pass-calculator.html) | Plays 2,000 challenges with your win rate and risk and counts how many pass. |
| [Gold profit calculator](widgets/gold-profit-calculator.html) | Profit or loss in dollars from entry, exit and lots. |
| [Compounding calculator](widgets/forex-compounding-calculator.html) | What steady gains add up to, and what one bad month takes back. |

## Use them

**The quick way.** Copy ready-made code from [foldforge.app/free-trading-widgets](https://foldforge.app/free-trading-widgets), where you can also see each widget working. We host it, so it updates itself.

```html
<iframe src="https://foldforge.app/embed/gold-market-hours?theme=dark&lang=es" title="Gold market clock" width="100%" height="260" style="border:0;max-width:560px" loading="lazy"></iframe>
```

**Host them yourself.** Copy the `widgets` folder to your site and point the iframe at your own copy. `index.html` shows all six on one page.

`?theme=dark` or `?theme=light` sets the look. Without it, the widget follows the visitor's device. The clock also takes `?lang=` with `en`, `es`, `pt`, `fr`, `id`, `vi`, `tr` or `ar`.

## Gold hours in your own code

[`gold-hours.js`](widgets/gold-hours.js) answers one question: is gold open, and when does that change? It works in the browser and in Node, and it has no dependencies.

```js
const goldHours = require("./widgets/gold-hours.js");
goldHours();                                  // { open: true, next: Date }
goldHours(new Date("2027-01-01T12:00:00Z"));  // { open: false, next: 2027-01-03T23:00:00.000Z }
```

It follows New York time, so it stays right when the clocks change, and it knows New Year's Day, Good Friday and Christmas. Some brokers use slightly different hours, and other US holidays can close gold early.

## Where the numbers come from

- One lot of gold is 100 oz, so a $1 move is worth $100 per lot. Check your broker, because a few use other sizes.
- The challenge odds treat every trade as independent. Real trades come in streaks, so real odds are often lower. [How we count](https://foldforge.app/methodology).
- The widgets do sums. They don't give advice or signals, and trading on margin can lose your whole deposit.

## Terms

Free on any website, commercial ones too. Please keep the small "Widget by FoldForge" line. Found a mistake, or need another language? Open an issue.

Made by [FoldForge](https://foldforge.app), software for MetaTrader traders: [Crucible](https://foldforge.app/crucible) stress-tests an MT5 backtest in the browser, and there are more [free trading tools](https://foldforge.app/tools).
