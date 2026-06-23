# VoltKit — Electronics Accessories Store

A simple e-commerce website for a small electronics-accessories shop, built for
**BTEC Unit 6 — Networking in the Cloud**. The site is deployed to **DigitalOcean
App Platform** (PaaS) with **CI/CD** via GitHub Actions + App Platform autodeploy.

## Pages
- **Home** (`/`) — hero, store highlights and popular products
- **Products** (`/products`) — full catalogue (image + price), loaded from the API
- **Contact** (`/contact`) — contact form and store details

## Tech
- Node.js + Express backend (serves pages + `/api/products` JSON API)
- Static HTML/CSS/JS frontend
- Dockerfile (containerisation)
- Jest + Supertest automated tests
- GitHub Actions CI pipeline (`.github/workflows/ci.yml`)

## Run locally
```bash
npm install
npm start        # http://localhost:8080
npm test         # run the automated tests
```

## Run with Docker
```bash
docker build -t voltkit-store .
docker run -p 8080:8080 voltkit-store
```

## Deploy to DigitalOcean App Platform
1. Push this repo to GitHub.
2. In DigitalOcean → **Apps → Create App → GitHub** and select this repo.
3. App Platform detects Node.js. Confirm:
   - Build command: `npm install`
   - Run command: `npm start`
   - HTTP port: `8080`
   - Health check path: `/health`
4. Enable **Autodeploy** (deploy on push) — this is the CD half of the pipeline.
5. Deploy. You get a live `*.ondigitalocean.app` URL.

## Endpoints
| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/products` | Products page |
| `/contact` | Contact page |
| `/api/products` | Product catalogue (JSON) |
| `/health` | Health check (used by App Platform) |
