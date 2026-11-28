# amortize

Slide the loan amount, rate, term and an optional extra monthly payment. amortize shows the monthly payment, total interest, the payoff date shift and how much interest the extra payment saves, with a balance chart comparing both paths.

![Light theme](docs/screenshots/light.png)
![Dark theme, no extra payment](docs/screenshots/dark-plain.png)

## Notes

- Standard fixed-rate amortization, monthly compounding. Zero-rate loans are handled.
- The final payment is trimmed so the balance lands exactly on zero.
- Figures are estimates for planning, not a lender quote.
- No dependencies, no build step.

## Run

```
npm start      # http://localhost:8828
npm test       # 15 tests, node:test
```

Logic is in `src/loan.js`. MIT licensed.
