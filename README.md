# ★ BUDG.EXE - Budget Tracker RPG ★

A retro pixel-art budget tracker with Game Boy aesthetics, RPG character progression, and real-time expense tracking.

## Stack
- React 18 + Vite
- Pure CSS (no UI library)
- localStorage for persistence (no backend needed)
- Deployable to Vercel instantly

---

## Run locally

```bash
cd budg-exe
npm install
npm run dev
```
Open http://localhost:5173

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel dashboard
1. Push to GitHub:
```bash
git init
git add .
git commit -m "init budg.exe"
git remote add origin https://github.com/YOUR_USERNAME/budg-exe.git
git push -u origin main
```
2. Go to https://vercel.com → New Project → Import your repo
3. Framework: **Vite** (auto-detected)
4. Click **Deploy** — done!

---

## Features
- 4 character classes (Saver, Spender, Investor, Hustler)
- Daily budget + savings goal tracking
- Real-time HP bar + warnings
- XP system + level progression
- Coin burst animation on expense log
- Screen shake on overspend
- Weekly bar chart + category breakdown
- Monthly totals
- 8 achievements to unlock
- Spending insights
- All data persists in localStorage
