# LongHold — Long-Term Investment Dashboard

A personal investment dashboard with AI-powered research, compound growth calculator, and buy order planner for Fidelity.

## Features
- **Dashboard** — Portfolio overview, allocation bar, holdings table, watchlist
- **Order Planner** — Live prices, adjustable allocation sliders, Fidelity copy-paste order sheet
- **Calculator** — Compound growth projections over 5, 10, 20 years with benchmark comparison
- **Research** — Paste any Barron's article and Claude AI extracts bullish/bearish thesis, tickers, and long-term fit

## Deploy in 10 minutes

### Option A: Netlify (recommended, free)
1. Go to https://app.netlify.com → "Add new site" → "Deploy manually"
2. Drag and drop the entire `longhold` folder
3. Done — you get a free URL like `https://longhold-abc123.netlify.app`

Or connect to GitHub for auto-deploys:
1. Push this folder to a GitHub repo
2. Go to Netlify → "Import from Git" → select repo
3. Build command: `npm run build` · Publish directory: `build`
4. Click Deploy

### Option B: Vercel (also free)
1. Install Vercel CLI: `npm i -g vercel`
2. From this folder: `vercel`
3. Follow the prompts — done in ~60 seconds

### Option C: Run locally
```bash
npm install
npm start
```
Opens at http://localhost:3000

## API Key
The Research tab calls the Anthropic API. The API key is handled by Claude.ai when using the embedded version. For your deployed site, add your Anthropic API key:

1. Get a key at https://console.anthropic.com
2. In Netlify: Site settings → Environment variables → Add `REACT_APP_ANTHROPIC_KEY`
3. In `src/components/Research.js`, update the fetch headers:
   ```js
   'x-api-key': process.env.REACT_APP_ANTHROPIC_KEY,
   'anthropic-version': '2023-06-01',
   ```

## Stack
- React 18 (Create React App)
- Zero external UI dependencies — pure CSS with design tokens
- Fraunces + DM Mono fonts (Google Fonts)
- Anthropic Claude API (claude-sonnet-4-20250514)
