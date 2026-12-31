# Multiple-Testing Sharpe Diagnostic

**Estimate a rough multiple-testing penalty for an observed backtest Sharpe ratio using the number of strategy variants tested and the number of return observations.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/backtest-overfit-checker/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/backtest-overfit-checker/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the diagnostic](https://shimrana00-ux.github.io/backtest-overfit-checker/)**

## Inputs

- Observed backtest Sharpe ratio
- Number of strategy variants/trials tested (integer, at least 1)
- Number of return observations (integer, at least 2)

## Approximation

The tool estimates the Sharpe standard error as:

`SE ≈ sqrt((1 + 0.5 × Sharpe²) / observations)`

It then estimates a multiple-testing penalty:

`Penalty ≈ SE × sqrt(2 × ln(trials))`

The displayed diagnostic is:

`Adjusted Sharpe ≈ observed Sharpe − penalty`

This is a deliberately rough expected-maximum-null-Sharpe approximation. It is not a formal Deflated Sharpe Ratio calculation.

## Important limitations

The approximation assumes independent observations and independent trials, and uses a simplified normal-sample standard-error expression. It does not model skewness, kurtosis, serial correlation, overlapping returns, correlated strategy variants, the exact selection process, or a full return distribution. It is not a Probability of Backtest Overfitting (PBO) calculation, does not prove a strategy is overfit, and is not a statistical significance test. A reliable assessment requires the underlying return series, trial design, and appropriate statistical methods.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
