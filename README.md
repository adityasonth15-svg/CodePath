# CodePath — Interactive Python Learning Platform

**Learn Python from Beginner to Pro — 100% in your browser.**

CodePath is a modern, login-free, static React + Vite Python learning platform deployable directly to **Cloudflare Pages**. Every active feature runs directly in your browser using **Pyodide WebAssembly** for Python execution and **browser `localStorage`** for saving learning progress.

- **GitHub Repository:** [https://github.com/adityasonth15-svg/CodePath.git](https://github.com/adityasonth15-svg/CodePath.git)
- **Backend / Database:** None required
- **API Keys:** None required

---

## Cloudflare Pages Configuration Summary

| Setting | Value |
| :--- | :--- |
| **Framework** | React (Vite) |
| **Build command** | `npm run build` |
| **Output directory** | `dist` |
| **Hosting** | Cloudflare Pages |
| **Backend** | None |
| **Database** | None |
| **Environment variables** | None required (`NODE_VERSION=20` optional) |

---

## Included Features

- **22-Topic Python Roadmap & Studio**: Structured Beginner (10), Intermediate (6), and Advanced (6) lessons with tutorials, notes, pitfalls, exercises, and an embedded Python editor.
- **Online Python Playground**: Run real Python 3 code directly in the browser via Pyodide WebAssembly with starter templates and local snippet saving.
- **Step-by-Step Code Visualizer**: Live `sys.settrace` tracer showing active lines, variables, call stack, and console output step by step.
- **Quick Reference Cheatsheet**: Searchable built-ins, string/list/dict methods, and keywords.
- **Practice Arena**: 24 randomized Easy, Medium, and Hard Python MCQs with explanations.
- **Code Games**: Six tracing and debugging game modes.
- **Timed Coding Test Series**: Strict countdown timer, No-Timer Practice mode, Custom Problem Practice bank, automated browser-side test grading, and reference solutions.
- **Interview Prep & Flashcards**: 24 placement-ready Python questions with active-recall flashcards.
- **Career Roadmaps**: Six post-Python specialization tracks.
- **Local Progress Tracking**: Saves completed lessons, quiz scores, game results, test results, XP, streaks, badges, snippets, and theme preferences in browser `localStorage`, with JSON export/import and **Reset Progress**.
- **AI Python Tutor (Coming Soon)**: Reserved as a future feature on the `/tutor` route. Not implemented yet—no Gemini API calls, no API keys, no backend, and no fake AI responses.

> **Progress Storage Note:** All progress is saved locally in your current browser using `localStorage` and is **not synchronized across devices**.

---

## 1. How to Extract the ZIP

1. Locate **`CodePath_Cloudflare_Deployment.zip`**.
2. Extract it to a folder on your computer:
   - **Windows:** Right-click the ZIP → **Extract All…** → choose a destination folder → **Extract**.
   - **macOS:** Double-click `CodePath_Cloudflare_Deployment.zip`.
   - **Linux / Terminal:**
     ```bash
     unzip CodePath_Cloudflare_Deployment.zip
     cd CodePath_Cloudflare_Deployment
     ```
3. Open a terminal inside the extracted **`CodePath_Cloudflare_Deployment`** folder (the folder containing `package.json`).

---

## 2. How to Install Node.js Dependencies

Make sure **Node.js 20 or newer** is installed (`node -v` and `npm -v` to verify). If not, download the LTS version from [https://nodejs.org](https://nodejs.org).

Install the project dependencies:

```bash
npm install
```

*(If you use Bun instead of npm, `bun install` works with the included `bun.lock` file.)*

---

## 3. How to Run the Website Locally

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed in your terminal (default: **`http://localhost:3000`**).  
Press **`Ctrl + C`** in the terminal to stop the server.

---

## 4. How to Build the Production Version

Run TypeScript type checking (optional but recommended) and create the static production build:

```bash
npm run lint
npm run build
```

Vite outputs the ready-to-deploy static website inside the **`dist/`** folder, including:
- `dist/index.html`
- `dist/_redirects` (enables SPA routing on page refresh)
- `dist/_headers` (basic security headers)
- `dist/assets/` (compiled JS, CSS, images, and logo)

You can preview the production build locally before deploying:

```bash
npm run preview
```

---

## 5. How to Deploy Using Cloudflare Pages

### Option A: Deploy via GitHub (Recommended)

1. Push the extracted project files to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Deploy CodePath static frontend"
   git branch -M main
   git remote add origin https://github.com/adityasonth15-svg/CodePath.git
   git push -u origin main
   ```
   *(If the repository already has commits, clone it first, copy the extracted files into it, then commit and push.)*
2. Sign in to the **[Cloudflare Dashboard](https://dash.cloudflare.com/)**.
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Select **`adityasonth15-svg/CodePath`**.
5. Enter these exact build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables (optional):** `NODE_VERSION` = `20`
6. Click **Save and Deploy**.

### Option B: Direct Upload (Without GitHub)

1. Run `npm install && npm run build` locally to generate the `dist/` folder.
2. In Cloudflare Dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Name your project (e.g., `codepath`).
4. Upload the **contents of the `dist/` folder** (including `_redirects` and `_headers`).
5. Click **Deploy site**.

> **Page Refresh / Client-Side Routing:** `public/_redirects` contains `/* /index.html 200`, which Vite copies to `dist/_redirects`. Cloudflare Pages uses this automatically so refreshing routes like `/roadmap`, `/playground`, `/tests`, or `/practice` works without 404 errors.

---

## 6. How to Connect Your Custom Domain (`codepath.in`)

1. Open your deployed project inside **Cloudflare Dashboard → Workers & Pages → your CodePath project**.
2. Click the **Custom domains** tab → **Set up a custom domain**.
3. Enter **`codepath.in`** and click **Continue**.
4. **If `codepath.in` DNS is already managed by Cloudflare:**
   - Click **Activate domain**. Cloudflare automatically creates the required DNS records and provisions the free SSL certificate.
5. **If `codepath.in` DNS is managed at another registrar (GoDaddy, Namecheap, Hostinger, etc.):**
   - Either add the **CNAME** record shown by Cloudflare pointing to your `<project>.pages.dev` URL, **or** switch your domain's nameservers to Cloudflare for full automatic DNS + SSL management.
6. *(Optional)* Repeat **Set up a custom domain** for **`www.codepath.in`**, and optionally add a Cloudflare Redirect Rule forwarding `www.codepath.in` → `https://codepath.in`.
7. Wait for the status to show **Active** (usually a few minutes; DNS propagation can take longer in some regions). HTTPS is enabled automatically.

---

## Project Structure

```text
CodePath_Cloudflare_Deployment/
├── public/
│   ├── _redirects               # Cloudflare Pages SPA fallback (/* /index.html 200)
│   ├── _headers                 # Basic static security headers
│   └── assets/                  # Static branding & college logo assets
├── src/
│   ├── App.tsx                  # App shell, client-side routing & sidebar
│   ├── index.css                # Tailwind CSS v4 & 50/25/25 theme tokens
│   ├── main.tsx                 # React entry point
│   ├── assets/images/           # Bundled imagery
│   ├── components/              # All views (Dashboard, Roadmap, Playground, Visualizer,
│   │                            # Cheatsheet, Games, Practice, TestSeries, Tutor Soon, etc.)
│   ├── context/                 # ProgressContext (localStorage) & ThemeContext
│   ├── data/                    # Lessons, quizzes, games, tests, cheatsheet & credits
│   ├── lib/                     # Pyodide runner & JSON helper
│   └── types/                   # Shared TypeScript interfaces & badge logic
├── .env.example                 # Notes that no env vars or API keys are required
├── .gitignore                   # Git ignore rules
├── bun.lock                     # Dependency lockfile
├── index.html                   # HTML entry point & meta tags
├── metadata.json                # Project metadata
├── package.json                 # Dependencies and scripts
├── README.md                    # Setup & Cloudflare Pages deployment guide
├── tsconfig.json                # TypeScript config
└── vite.config.ts               # Vite production build config
```

---

## Project Credits

**College CSE Mini Project**  
**Department:** Department of Computer Science & Engineering  
**College:** Guru Nanak Dev Engineering College, Bidar (VTU Belagavi)

- **Group Number:** `G-8`
- **Team Name:** Team CodePath
- **Team Members & USNs:**
  - Aditya Sonth (`3GN24CS007`)
  - Amit (`3GN24CS016`)
  - Aditya Patil (`3GN24CS008`)
- **Project Guide:** Prof. Aishwarya
