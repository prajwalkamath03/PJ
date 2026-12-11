# StrikeDesk

A dark-mode React + TypeScript + Vite trading workspace for Indian index options and futures.

## Phase 1 scope

- Responsive dashboard with sidebar navigation
- NIFTY 50 and BANK NIFTY instrument switcher
- ₹1,00,000 virtual paper account
- Mock market watch, indicative chart and options-chain snapshot
- Options chain screen with expiry and strike filters
- Placeholder workspaces for strategy builder, futures, paper trading, portfolio and journal

> All market values are illustrative mock data. No live exchange feed, broker connection or real order execution is configured.

## Run locally

```bash
cd strike-desk
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Stack

- React 19 + TypeScript
- Vite
- Ant Design
- Lucide React

## Next phases

1. Implement options analytics and payoff calculations.
2. Add the paper order and position engine.
3. Add persistence and risk controls.
4. Integrate an authorised market-data provider.
