# Bulls Software

Production-ready full-stack website for a premium IT company.

## Stack

- Frontend: Vue 3, Vue Router, Pinia, Tailwind CSS
- Backend: Node.js, Express, PostgreSQL
- Auth: JWT access/refresh tokens
- Deployment: Docker, Nginx, GitHub Actions CI

## Features

- JWT auth: register/login/refresh/logout + `/auth/me`
- PostgreSQL migrations and seeds
- Public blog + admin blog CRUD (admin-only)
- Lead form endpoint with validation
- Loading/error/empty states and responsive dark UI

## Local Setup

1. Install dependencies:

```bash
cd frontend && npm install
cd ../backend && npm install
```

2. Create env files:

- `cp frontend/.env.example frontend/.env`
- `cp backend/.env.example backend/.env`

3. Start PostgreSQL (Docker):

```bash
docker compose up -d
```

4. Run database migrations and seeds:

```bash
cd backend
npm run db:migrate
npm run db:seed
```

5. Start backend and frontend:

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

## Demo Credentials

- Admin: `admin@bulls.software` / `Password123!`
- Client: `client@bulls.software` / `Password123!`

## Production Deploy

Build and run production stack:

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

The frontend container serves static files via Nginx and proxies `/api` to backend.

## One-Click Deploy on Render

This repo now includes `render.yaml` (Blueprint).  
In Render, choose **New +** -> **Blueprint** -> connect this repository -> deploy.

If you use a **Docker** web service on Render and override the start command, always wrap chained commands:  
`sh -c "npm run db:migrate && node src/server.js"` — otherwise you get `not found` (exit 127).  
The backend `Dockerfile` already uses this pattern in `CMD`.

Blueprint provisions in one click:

- PostgreSQL database
- Backend web service (`bulls-software-api`)
- Frontend static site (`bulls-software-web`)

### Post-deploy note

`db:migrate` runs automatically on backend start.

If you also want demo users/posts, run seed once in backend Render shell:

```bash
npm run db:seed
```
