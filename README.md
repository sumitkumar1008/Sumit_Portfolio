# Sumit Kumar — Full Stack Developer Portfolio (MERN)

![CI](https://img.shields.io/badge/CI-GitHub%20Actions-blue)
![Stack](https://img.shields.io/badge/Stack-MERN%20(ES%20Modules)-green)
![API Docs](https://img.shields.io/badge/API%20Docs-Swagger%20OpenAPI%203-brightgreen)

A full stack MERN portfolio built with **MongoDB, Express, React 18, Tailwind CSS, and Node.js (ES Modules)**.

## Highlights

- **Dual Modes (`dark_mode` & `developer`)**: Clean recruiter-focused UI by default, plus a full coder theme with matrix/grid Hero canvas, `git log` timeline, `package.json` stack, runtime logs, YAML education manifest, and an interactive floating **Terminal** (`Ctrl+\``).
- **Project Case Studies (`/projects/:slug`)**: Horizontal snap-scrolling project visuals with lightbox preview, metrics, architecture decisions, challenges, and measured results.
- **Admin Dashboard (`/admin`)**: JWT access tokens in memory + `httpOnly` refresh cookies, project/experience/education/skill/profile CRUD, Cloudinary media uploads, and contact inbox.
- **Two-Way Contact Emails**: Validates messages with Zod, stores them in MongoDB, notifies the owner via Nodemailer, and sends an auto-reply confirmation.

## Project Structure

```text
├── client/                 # React 18 + Vite + Tailwind frontend
│   ├── public/             # Static assets, resume PDF, favicon, robots/sitemap
│   └── src/                # Components, pages, hooks, context, services, tests
├── server/                 # Express + Mongoose REST API (/api/v1 & /api/docs)
│   └── src/                # Config, controllers, middleware, models, routes, services, validators
├── .github/workflows/      # GitHub Actions CI (lint, test, build)
├── render.yaml             # Render Blueprint (API Web Service + Static Site)
└── .gitignore              # Keeps node_modules, dist, .env, logs, and caches untracked
```

## Local Development

```bash
# 1. Backend API (http://localhost:5000, Swagger docs at /api/docs)
cd server
npm install
cp .env.example .env
npm run seed
npm run dev

# 2. Frontend Client (http://localhost:5173)
cd client
npm install
cp .env.example .env
npm run dev
```

## Deploying Together on Render (Single Web Service)

You can deploy both the React frontend and Express API together as **one** Web Service using [render.yaml](render.yaml) or manual setup:

- **Root Directory:** *(leave blank / repo root)*
- **Build Command:** `npm run build` *(installs `server` & `client` dependencies and builds `client/dist`)*
- **Start Command:** `npm start` *(starts `server/src/server.js`, which serves both `/api/v1` and `client/dist`)*
- **Health / Uptime Bot URL:** `/health` or `/api/v1/health` (`GET` / `HEAD`, bypasses API rate limiting)
- **Environment Variables:** Set values from `server/.env.example`, with `NODE_ENV=production` and `CLIENT_URL=https://<your-service>.onrender.com`. (`VITE_API_URL` is not needed when deployed together because the client defaults to `/api/v1`.)

## Verification

```bash
# Backend (ESLint + Vitest + Supertest)
cd server && npm run lint && npm test

# Frontend (ESLint + Vitest + Vite production build)
cd client && npm run lint && npm test && npm run build
```
