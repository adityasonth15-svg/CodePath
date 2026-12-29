# CodePath — Interactive Python Learning Platform

**Learn Python from Beginner to Pro — 100% in your browser.**

CodePath is a modern, login-free, static React + Vite Python learning platform deployable directly to **Cloudflare Pages**. Every core feature runs directly in your browser using **Pyodide WebAssembly** for Python execution and **browser `localStorage`** for progress tracking.

## Live Website

Published reference URL:  
**[https://codepath-ai-interactive-python-learning-platform.ai.studio](https://codepath-ai-interactive-python-learning-platform.ai.studio)**

---

## Key Features (All Unlocked, No Login Required)

### Core Learning
- **22-Topic Python Roadmap & Studio**: Structured curriculum spanning **Beginner (10)**, **Intermediate (6)**, and **Advanced (6)** tiers with tutorials, notes, pitfalls, micro-exercises, and a live Python editor.
- **Online Python Playground**: Write and run real Python code via Pyodide WebAssembly with starter templates, `Ctrl+Enter` execution, console output, and local snippet saving.
- **Step-by-Step Code Visualizer**: Live `sys.settrace` tracer showing active lines, variable values, call stacks, and `stdout` frame by frame.
- **Quick Reference Cheatsheet**: Searchable reference for built-ins, string methods, list methods, dictionary methods, and keywords with one-click Playground loading.

### Practice & Assessments
- **Timed Coding Test Series**: Algorithmic Python tracks with a strict countdown timer, **No-Timer Practice** mode, **Custom Problem Practice** bank, automated visible & hidden test-case grading in the browser, and optimal reference solutions.
- **Code Games**: Six rapid-fire tracing modes (*Predict the Output*, *Find the Error*, *Fill in the Blank*, *Debugging*, and more).
- **Practice Arena**: 24 Easy, Medium, and Hard Python MCQs with instant explanations and accuracy tracking.
- **Interview Prep & Flashcards**: 24 placement-ready Python questions with clean code answers and flashcard mode.

### Guidance, Storage & Themes
- **What After Python? Career Roadmaps**: Six curated specialization tracks with roadmaps, core libraries, and project ideas.
- **Local Progress Analytics & Backup**: Tracks XP, levels, daily streaks, badges, quiz scores, game results, test results, and snippets in `localStorage`. Supports JSON export/import and one-click **Reset Progress**.
- **Local-Storage Notice**: Progress is stored **locally in the current browser only** and is **not synchronized across devices**.
- **50 / 25 / 25 UI Design System**: High-contrast Black / White / Yellow default theme plus *Navy · Ivory · Coral* and *Forest · Cream · Gold* presets.

---

## Planned Future Feature

- **AI Python Tutor (Coming Soon)**: Reserved as a dedicated route (`/tutor` → `src/components/TutorView.tsx`) so it can be integrated cleanly in a future update. Currently not implemented—no Gemini API calls, no backend, no API keys, and no simulated responses.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide Icons, Motion |
| **Python Runtime** | Pyodide (WebAssembly Python interpreter & `sys.settrace` running in-browser) |
| **Persistence** | Browser `localStorage` (`codepath_local_state_v1`, `codepath_theme_preset_v1`) |
| **Hosting** | Static SPA compatible with Cloudflare Pages (`dist/` + `public/_redirects`) |

---

## Project Structure

```text
.
├── public/
│   ├── _redirects                   # Cloudflare Pages SPA fallback (/* /index.html 200)
│   ├── _headers                     # Basic static security headers
│   └── assets/                      # Static branding & college logo assets
├── src/
│   ├── App.tsx                      # App shell, URL route sync, search & responsive sidebar
│   ├── index.css                    # 50/25/25 CSS tokens & theme presets
│   ├── context/
│   │   ├── ProgressContext.tsx      # localStorage persistence, XP, streaks, backup & reset
│   │   └── ThemeContext.tsx         # Persistent theme switcher
│   ├── lib/
│   │   ├── pyodideRunner.ts         # Browser-side Pyodide execution, tracing & grading
│   │   └── safeFetchJson.ts         # Utility helper
│   ├── data/                        # Roadmap, cheatsheet, games, tests, quizzes & careers
│   ├── types/                       # TypeScript interfaces & client badge logic
│   └── components/                  # Dashboard, Roadmap, Playground, Visualizer,
│                                    # TestSeries, Games, Practice, Interview, Tutor (Coming Soon), etc.
├── .env.example                     # No environment variables or API keys required
├── index.html                       # Vite HTML entry point
├── vite.config.ts                   # Vite build config
└── package.json                     # Frontend-only scripts and dependencies
```

---

## Local Development

### Prerequisites
- **Node.js 20+** and **npm**

### Commands

```bash
npm install      # Install frontend dependencies
npm run dev      # Start Vite dev server at http://localhost:3000
npm run lint     # Run TypeScript check (tsc --noEmit)
npm run build    # Build production static bundle into dist/
npm run preview  # Preview the dist/ build locally on port 3000
```

---

## Deploying to Cloudflare Pages

1. Push this project to a Git repository (or direct upload).
2. In the **Cloudflare Dashboard**, go to **Workers & Pages → Create → Pages**.
3. Configure the build settings:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable (optional)**: `NODE_VERSION` = `20`
4. Click **Save and Deploy**.

> **Client-side routing note**: `public/_redirects` contains `/* /index.html 200`, which Vite copies to `dist/_redirects`. Cloudflare Pages automatically uses it so refreshing routes like `/roadmap`, `/playground`, or `/tests` always loads the app cleanly.

---

## Project Credits

**College CSE Mini Project**  
**Department:** Department of Computer Science & Engineering  
**College:** Guru Nanak Dev Engineering College, Bidar (VTU Belagavi)

- **Group Number**: `G-8`
- **Team Name**: Team CodePath
- **Team Members & USNs**:
  - Aditya Sonth (`3GN24CS007`)
  - Amit (`3GN24CS016`)
  - Aditya Patil (`3GN24CS008`)
- **Project Guide**: Prof. Aishwarya
