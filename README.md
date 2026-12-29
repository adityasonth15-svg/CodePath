# CodePath — Interactive Python Learning Platform

**Learn Python from Beginner to Pro — 100% in your browser.**

CodePath is a modern, login-free, static React + Vite Python learning platform hosted on **Hostinger**. Every active feature runs directly in your browser using **Pyodide WebAssembly** for Python execution and **browser `localStorage`** for saving learning progress.

- **Live Website:** [https://codepath.in](https://codepath.in)
- **Hosting:** Hostinger
- **GitHub Repository:** [https://github.com/adityasonth15-svg/CodePath.git](https://github.com/adityasonth15-svg/CodePath.git)
- **Backend / Database:** None required
- **API Keys:** None required

---

## Deployment Summary

| Setting | Value |
| :--- | :--- |
| **Live Domain** | `https://codepath.in` |
| **Hosting** | Hostinger |
| **Framework** | React (Vite) |
| **Build command** | `npm run build` |
| **Output directory** | `dist` |
| **Backend** | None |
| **Database** | None |
| **Environment variables** | None required |

---

## Features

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
- **AI Python Tutor (Coming Soon)**: Reserved as a future feature on the `/tutor` route. Not implemented yet—no API calls, no API keys, no backend, and no fake AI responses.

> **Progress Storage Note:** All progress is saved locally in your current browser using `localStorage` and is **not synchronized across devices**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide Icons, Motion |
| **Python Runtime** | Pyodide (WebAssembly Python interpreter & `sys.settrace` running in-browser) |
| **Persistence** | Browser `localStorage` |
| **Hosting** | Hostinger (`https://codepath.in`) |

---

## Local Development

### Prerequisites
- **Node.js 20+** and **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/adityasonth15-svg/CodePath.git
cd CodePath
```

### 2. Install Dependencies

```bash
npm install
```

*(If you use Bun instead of npm, `bun install` works with the included `bun.lock` file.)*

### 3. Start the Development Server

```bash
npm run dev
```

Open **`http://localhost:3000`** in your browser. Press **`Ctrl + C`** to stop the server.

### 4. Type Check & Build for Production

```bash
npm run lint
npm run build
```

Vite generates the static production build inside the **`dist/`** folder. To preview the production build locally:

```bash
npm run preview
```

---

## Deploying Updates on Hostinger

1. Build the latest production files locally:
   ```bash
   npm install
   npm run build
   ```
2. Log in to **Hostinger hPanel** → open **Websites** → **Manage** for **`codepath.in`**.
3. Open **File Manager** and navigate to **`public_html/`**.
4. Upload the **contents of the `dist/` folder** (`index.html`, `assets/`, etc.) into `public_html/`.
5. For direct refreshes on client-side routes (such as `https://codepath.in/roadmap` or `https://codepath.in/playground`), add this `.htaccess` file inside `public_html/`:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

*(A `vercel.json` config is also included in the repository if you ever deploy on Vercel.)*

---

## Project Structure

```text
CodePath/
├── public/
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
├── README.md                    # Setup & Hostinger deployment guide
├── tsconfig.json                # TypeScript config
├── vercel.json                  # Optional Vercel SPA config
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
- **Live Website:** [https://codepath.in](https://codepath.in)
