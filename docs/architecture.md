# Architecture

Cup Swap is a standalone project with its own frontend, API worker, database, and deploy pipeline.

## File Structure

```
├── api/
│   ├── worker.js          # Cloudflare Worker — GET/POST /api/scores
│   ├── wrangler.toml      # Worker config (cup-game-api)
│   └── schema.sql         # D1 table schema + index
├── src/
│   ├── App.jsx            # Game orchestrator, DndContext, difficulty toggle
│   ├── main.jsx           # React entry point
│   ├── index.css          # Tailwind + custom cup/slot styles
│   ├── components/
│   │   ├── Cup.jsx        # Draggable SVG cup
│   │   ├── TableRow.jsx   # Droppable slots + table surface
│   │   ├── CupTray.jsx    # Bottom tray with player's cups
│   │   ├── Timer.jsx      # 60s countdown (pulses red under 10s)
│   │   ├── CheckButton.jsx
│   │   ├── ResultCounter.jsx
│   │   ├── WinScreen.jsx  # Confetti + stats + leaderboard + save score
│   │   ├── LoseScreen.jsx # Target reveal + leaderboard
│   │   └── AuthModal.jsx  # Display name input for score saving
│   ├── hooks/
│   │   ├── useGameLogic.js  # Target generation, check logic, DnD state
│   │   └── useTimer.js     # 60s countdown hook
│   └── lib/
│       └── supabase.js    # API client (fetchLeaderboard, submitScore)
├── .github/workflows/
│   └── deploy.yml         # CI: build frontend → Pages, deploy worker
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
└── .env.example
```

## Cloudflare Resources

| Resource | Name | Type |
|----------|------|------|
| Pages project | `cup-game` | Direct Upload via GitHub Actions |
| Worker | `cup-game-api` | ESM module |
| D1 database | `cup-game-scores` | Leaderboard storage |
| Custom domain | `game.kloudsite.com` | Points to Pages project |

## Deploy Flow

Push to `main` triggers `.github/workflows/deploy.yml`:

1. `npm ci` + `npm run build` (with `VITE_API_URL` baked in)
2. Deploy `dist/` to Cloudflare Pages
3. Deploy `api/worker.js` via wrangler

### Required GitHub Secrets

| Secret | Description |
|--------|-------------|
| `CLOUDFLARE_API_TOKEN` | API token with Pages, Workers, and D1 permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |

### API Token Permissions

- Account.Cloudflare Pages (Edit)
- Account.Workers Scripts (Edit)
- Account.D1 (Edit)

## API Endpoints

**GET** `/api/scores?difficulty=easy|hard`
Returns top 10 scores for the given difficulty.

**POST** `/api/scores`
```json
{
  "player_name": "string (max 20)",
  "time_remaining": "integer",
  "checks_used": "integer",
  "difficulty": "easy|hard"
}
```

## D1 Schema

```sql
CREATE TABLE scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player_name TEXT NOT NULL,
  time_remaining INTEGER NOT NULL,
  checks_used INTEGER NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'easy',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX idx_scores_ranking ON scores(difficulty, checks_used ASC, time_remaining DESC);
```
