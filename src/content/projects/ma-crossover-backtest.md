---
title: Moving average backtester
tagline: Tests a simple trading strategy on past prices. I wrote it from scratch in Python.
stack: [Python, numpy, pandas, matplotlib, Alpaca Markets API]
role: A project I work on by myself
dates: Mar 2026 – Present
status: In progress
links:
  repo: https://github.com/pranavg237/quant-projects/tree/main/ma-crossover-backtest
summary: It buys when the short average crosses above the long one and sells when it crosses back. It made less than just holding SPY, but it also lost less in the worst stretch.
stats:
  - { value: 8.5%, label: 'a year, against 10.5% for holding SPY' }
  - { value: −34%, label: 'worst drop, against −55% for holding SPY' }
caption: 'SPY from 2005 to August 2025, on a log scale. The solid line is the short average and the dashed line is the long one. The strategy holds during the shaded parts. The numbers below are for 50 and 200 days, after costs.'
featured: true
order: 4
tone: backtester
---

## What it is

You give it a short and a long moving average, and it shows how trading on them would have gone. It decides when to buy and sell, sizes each position, takes out trading costs and tracks the account the whole way through.

## Why I wrote it from scratch

There are libraries that do this already. I wrote the Sharpe ratio, the max drawdown and the win rate myself instead, so I know exactly how each number is calculated.

I also ran it on a **$100K paper portfolio** through Alpaca. That is simulated money, not real money.

## The hard part

Not fooling myself. If you try every pair of averages on 20 years of prices and keep the best one, of course it looks great. You picked it because you already knew what happened.

So I used walk-forward optimization. It picks the averages on one stretch of time, tests them on the next stretch, and then moves forward and does it again. The test never gets to see the future.

## What is next

I am adding a Fama-French factor model, and working through Joshi's quant interview guide at the same time.

The code is [on GitHub](https://github.com/pranavg237/quant-projects/tree/main/ma-crossover-backtest).
