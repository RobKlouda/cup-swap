# Cup Swap

A Mastermind-style color deduction game. Drag cups into slots, check your sequence, and match the hidden pattern before the 60-second timer runs out.

**[Play now](https://game.kloudsite.com)** | **[App Store](https://apps.apple.com/us/app/cup-swap/id6612036012)**

## How to Play

1. A hidden sequence of colored cups is generated
2. Drag cups from the tray into the table slots
3. Click **Check** to see how many are in the correct position
4. Rearrange and check again — solve it before time runs out

### Difficulty

| Mode | Cups | Colors |
|------|------|--------|
| Easy | 5 | 5 unique |
| Hard | 8 | 8 unique |

### Scoring

Leaderboards are separate per difficulty. Ranked by fewest checks used, then most time remaining as tiebreaker.

## Tech Stack

- **Frontend** — React 18, Vite 5, Tailwind CSS
- **Drag & Drop** — @dnd-kit/core
- **Animations** — Framer Motion, party-js (confetti)
- **API** — Cloudflare Workers
- **Database** — Cloudflare D1
- **Hosting** — Cloudflare Pages
- **iOS** — Native app via App Store

## Local Development

```bash
cp .env.example .env
npm install
npm run dev
```

For the API worker:

```bash
cd api
wrangler dev
```

## Documentation

See [docs/architecture.md](docs/architecture.md) for file structure, infrastructure details, API endpoints, and deploy workflow.
