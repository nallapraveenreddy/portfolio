# Praveen's portfolio

A responsive portfolio built with React and Vite, ready to publish with GitHub Pages.

## Run locally

Requires **Node.js** `20.19+` or `22+` (Vite 8; GitHub Actions uses Node `22`).

```sh
npm install
npm run dev
```

## Add or update projects

Edit `src/screens/Portfolio/projects.json` to add or update project cards. Each entry uses:

- `number`, `category`, `accent`, and `status` for card metadata and visual style (`Portfolio.jsx` maps each project `title` to a unique icon, falling back to `category`)
- `title`, `description`, and `stack` for the project details
- `route` for an optional local practice app link; clicking the card opens it in the same tab
- `liveUrl` and `sourceUrl` for optional live demo and source code links (links appear automatically when provided; when `liveUrl` is set without `route`, clicking the card opens `liveUrl` in a new tab)

The **Maize leaf disease prediction** (`01`, `https://prediction-me.onrender.com/`) and **AetherChat — AI chatbot** (`02`, `https://aetherchat-praveen.vercel.app/`) cards link to deployed full-stack and ML applications. The **OTP generator & verifier** (`03`, `/otp`) is an interactive two-step client-side demo using the Web Crypto API (`crypto.getRandomValues`) with configurable length and expiry, countdown progress, clipboard copy, paste-aware digit inputs, attempt limits, and a resend flow that returns to the generate step when expired or locked. The scoreboard, calculator, task explorer, and counter cards (`04`–`07`) open local practice apps from this repository. The projects section includes category filter pills (**All**, **AI & Full-Stack**, and **React Practice**) maintained in `src/screens/Portfolio/Portfolio.jsx`; `src/App.jsx` defines the portfolio route and practice routes. To add another project, copy an entry in `projects.json` and update its details and links—a showcased project can live in any repository or hosted service.

## Practice app routing

React Router resolves app routes relative to Vite's configured base. The portfolio is at that base URL, not necessarily the domain root:

- **Project Pages:** the base is `/<repository>/`, such as `/portfolio/` for the `portfolio` repository.
- **User Pages:** for a repository named `<username>.github.io`, the base is `/`.
- **Local development:** the base is also `/`.

| App route (relative to base) | Project Pages example   | User Pages / local URL path |
| ---------------------------- | ----------------------- | --------------------------- |
| `/`                          | `/portfolio/`           | `/`                         |
| `/otp`                       | `/portfolio/otp`        | `/otp`                      |
| `/calculator`                | `/portfolio/calculator` | `/calculator`               |
| `/counter`                   | `/portfolio/counter`    | `/counter`                  |
| `/api`                       | `/portfolio/api`        | `/api`                      |
| `/theme`                     | `/portfolio/theme`      | `/theme`                    |

Replace `/portfolio/` with your configured project base when using a different repository name. Do not include `/portfolio/` for a user-page deployment; for example, its calculator URL is `https://<username>.github.io/calculator`.

The `/api` route opens the task data explorer and requires access to JSONPlaceholder. Requests that take longer than 10 seconds are aborted and show a timeout message instead of remaining in the loading state; reload the page to retry. Leaving the screen cancels the request and its timer without showing an error. Each practice screen has a link back to the portfolio's projects section. Unknown routes show a not-found screen. The empty Todo screen is not routed.

GitHub Pages cannot rewrite requests to the app. The Vite build generates `404.html`, which redirects direct visits and refreshes through the base homepage using a `__pages_route` query parameter. The entry point restores the original path, query, and fragment before React Router starts. The initial request still receives HTTP 404 before this client-side redirect; JavaScript must be enabled. Deploy the entire `dist` output, including `404.html`. Vite's development fallback alone does not test this production behavior.

## Personal profile data

Edit `src/screens/Portfolio/profile.json` to personalize the portfolio. The bio, education, and work history reflect the 2025 AIML graduation, internship beginning in May 2025, and full-time employment beginning in September 2025. The introduction and availability highlight an active search for AI-related roles while retaining the current Software Engineer title and React/Single-SPA experience. Location is optional and currently blank; contact links are populated.

You can also edit the role, introduction, availability, and skills there (currently aligned with the featured projects: React, Single-SPA microfrontends, Python, FastAPI, Flask, TensorFlow / Keras, Gemini API, SQL, PL/SQL, PostgreSQL, and SQLite). Keep demonstrated experience separate from career goals: add additional certifications, project outcomes, and resume links when confirmed and available. The contact invitation is maintained in `src/screens/Portfolio/Portfolio.jsx`.

## Profile assistant widget

The portfolio page includes a floating **Ask about me** chat widget (`src/screens/Portfolio/components/ProfileChatWidget.jsx`, styled in `profileChatWidget.css`) powered entirely in the browser by `src/screens/Portfolio/profileAssistant.js` using `profile.json` and `projects.json` (no backend or API key required). It answers questions about background, experience, education, skills (using exact word-boundary matching), featured projects, and contact links, with quick-prompt chips, smooth open/close transitions, responsive icon-only launcher on small screens, `Escape` handling, and background scroll locking while open.

## Publish with GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.

The Vite base path is selected from GitHub Actions' repository name, so both project pages (`username.github.io/repository/`) and user pages (`username.github.io/`) use the right asset paths. For local development, the base path is `/`.

## Personalize

The Google Fonts import in `src/index.css` is optional; system fonts are a suitable offline fallback.
