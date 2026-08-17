# SkillSpring — Frontend

React 19 + TypeScript + Vite 6 frontend for SkillSpring, a PK-5 learning platform. Needs the backend (`skillspring` repo) running on `:8080`.

All cross-project docs (overview, subscriptions, deployment, DB schema) now live in the sibling `skillspring` repo — see `../skillspring/CLAUDE.md` and `../skillspring/.claude/docs/` if you have both checked out, or https://github.com/battagiriwork-skills/skillspring otherwise.

## Run it

```bash
npm run dev   # :5173 — expects the backend already running on :8080
```

Test login: `curltest@example.com` / `TestPass123`.

## Architecture

- **`pages/`** — `LoginPage`/`SignupPage` (full-bleed split-screen: warm illustrated side panel + white form panel), `CatalogPage` (grade/subject filter chips, subject-color-coded cards), `MaterialDetailPage` (two tabs: kid-facing interactive content vs. parent/teacher lesson plan, plus a sidebar with facts + related materials)
- **`activities/`** — the interactive kid-facing components:
  - `KidPassage` — reading passage with a "🔊 Read to me" button (browser `SpeechSynthesis` API) and clickable vocabulary chips
  - `InteractiveQuiz` — renders one quiz (title/instructions/questions). Click an answer → instant ✅/❌ + explanation, running score. Handles `MULTIPLE_CHOICE` and `TRUE_FALSE` only — no typed-answer question type exists, by design (PK-5 kids can't type reliably)
- **`auth/AuthContext`** — JWT stored in `localStorage`, `useAuth()` hook
- **`api/client.ts`** — thin `fetch` wrapper, typed `Material`/`Quiz`/`QuizQuestion` shapes matching the backend's JSON exactly (no client-side parsing of a JSON-string blob — the backend returns real nested objects)
- **`index.css`** — shared design tokens: `--accent` (indigo), `--cta` (orange), subject colors for math/reading/science, reused across auth pages and the catalog

## Gotchas

- **Vite is pinned to 6.x deliberately** (`@vitejs/plugin-react` 4.x) — the scaffolded Vite 8 (rolldown bundler) fails with a native binding error on this machine's Node (v20.18.0). Don't let a future `npm install` or template regenerate drift back to Vite 8.
- **Google Sign-In button renders but doesn't work** — `.env` has a placeholder `VITE_GOOGLE_CLIENT_ID`. Needs a real Google Cloud OAuth Client ID.
- `.env` is gitignored; `.env.example` documents the required vars.

## Git

Remote: `https://github.com/battagiriwork-skills/skillspring-ui.git`. Pushed to `main`.

## Not built yet

Teacher/guardian dashboard, child profiles, any premium/paywall UI, server-side quiz score persistence (quizzes currently grade entirely client-side).
