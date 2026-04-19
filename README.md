# PROJECT G — defence Intelligence System
### Next.js App · Powered by Google Gemini 2.5 Flash · Deployable on Vercel

---

## Project Structure

```
project-g/
├── app/
│   ├── layout.js              ← Root layout + metadata
│   ├── page.js                ← Home / Overview
│   ├── globals.css            ← Global styles
│   ├── module01/page.js       ← Module 01: Deepfake Image Analysis
│   ├── module02/page.js       ← Module 02: Fake News Detection
│   ├── module03/page.js       ← Module 03: Tactical Response Planner
│   ├── about/page.js          ← About Developer
│   └── api/
│       ├── generate/route.js       ← Text analysis API
│       ├── analyze-image/route.js  ← Vision analysis API
│       └── key-status/route.js     ← Key configuration status
├── components/
│   ├── AppShell.js     ← Client wrapper with API key state
│   ├── Navbar.js       ← Top navigation + key modal
│   ├── Footer.js       ← Footer with dev links
│   └── UIComponents.js ← Shared UI components
├── .env.local          ← API key (never committed)
├── package.json
└── next.config.js
```

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Get a FREE Gemini API key
1. Go to **https://aistudio.google.com**
2. Sign in with your Google account
3. Click **"Get API Key"** → **"Create API key"**
4. Copy the key (starts with `AIzaSy...`)

### 3. Configure API key

**Option A — Server-side (recommended for Vercel):**
Add to `.env.local`:
```
GEMINI_API_KEY=AIzaSy...your_key_here
```

**Option B — User-provided via UI:**
Leave `.env.local` empty. Users can click **"SET KEY"** in the navbar to enter their key. It stays in sessionStorage — never sent to a third party.

### 4. Run locally
```bash
npm run dev
```
Open: http://localhost:3000

---

## Modules

| Module | Function | Input |
|--------|----------|-------|
| 01 — IMAGE INTEL | Deepfake detection | Upload JPG/PNG/WEBP |
| 02 — TEXT INTEL | Fake news analysis | Paste article/headline |
| 03 — TACTICAL RESPONSE | Counter-asset planning | Type enemy assets |

---

## Deploy to Vercel

```bash
# Build test locally
npm run build
npm run start

# Deploy
vercel --prod
```

Or connect GitHub repo in Vercel dashboard. Set `GEMINI_API_KEY` in Vercel **Environment Variables**.

---

## Free Tier Limits (Gemini 2.5 Flash)

| Limit | Value |
|-------|-------|
| Requests per minute | 15 |
| Requests per day | 1,500 |
| Tokens per minute | 1,000,000 |
| Cost | **FREE** |

---

## Security

- API key stored in `process.env.GEMINI_API_KEY` on the server
- Never exposed to the browser
- User-provided keys sent only to `/api/*` routes (server-side) via POST body
- `sessionStorage` used client-side (cleared on tab close)

---

*PROJECT G v2.0 — Next.js Edition · Authorized Use Only*
