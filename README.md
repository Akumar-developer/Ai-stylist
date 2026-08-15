# Ai-stylist

Microservices rewrite of **StyleMate AI** — an outfit-recommendation platform built on the Groq LLM API. This repo splits it into independently deployable services as a portfolio case study in monolith → microservices evolution.

## Architecture

```
Client → Gateway (3000) → Auth (3001)
                        → User (3002)
                        → Wardrobe (3003)
                        → Ai (3004)
```

Sync REST for v1. RabbitMQ is planned for cross-service async events (e.g. wardrobe updates triggering re-recommendation) — not yet implemented.

| Service  | Port | Responsibility                                    | Key deps                                                |
|----------|------|----------------------------------------------------|----------------------------------------------------------|
| gateway  | 3000 | Single entry point, request routing, JWT verification | `http-proxy-middleware`, `jsonwebtoken`                  |
| Auth     | 3001 | Signup/login, password hashing, JWT issuance, email verification | `bcrypt`, `jsonwebtoken`, `mongoose`, `nodemailer`, `ejs` |
| User     | 3002 | User profile data                                 | `mongoose`, `cors`                                        |
| wardrobe | 3003 | Wardrobe/clothing item CRUD                       | `mongoose`                                                 |
| ai       | 3004 | Groq LLM calls for outfit recommendations         | `groq-sdk`, `axios`                                        |

All services: Express 5, `morgan` for logging, `dotenv` for config, `nodemon` for dev reload.

## Status

Early-stage scaffold. Each service is independently runnable with its own `package.json`, but there's no `docker-compose.yml`, no shared `.env.example`, and no gateway ↔ service auth contract documented yet in-repo. Treat everything below as the intended dev workflow, not a verified one-command setup.

## Prerequisites

- Node.js 18+
- MongoDB instance (local or Atlas) — one connection string per service or a shared cluster with separate DBs
- Groq API key

## Local setup

Each service needs its own install and `.env`. From repo root:

```bash
for svc in gateway Auth User wardrobe ai; do
  cd $svc && npm install && cd ..
done
```

Example `.env` per service (adjust names to match actual code):

**gateway/.env**
```
PORT=3000
AUTH_SERVICE_URL=http://localhost:3001
USER_SERVICE_URL=http://localhost:3002
WARDROBE_SERVICE_URL=http://localhost:3003
AI_SERVICE_URL=http://localhost:3004
JWT_SECRET=<shared-secret>
```

**Auth/.env**
```
PORT=3001
MONGO_URI=<mongodb-connection-string>
JWT_SECRET=<shared-secret>
SMTP_HOST=<smtp-host>
SMTP_USER=<smtp-user>
SMTP_PASS=<smtp-pass>
```

**User/.env**
```
PORT=3002
MONGO_URI=<mongodb-connection-string>
```

**wardrobe/.env**
```
PORT=3003
MONGO_URI=<mongodb-connection-string>
```

**ai/.env**
```
PORT=3004
GROQ_API_KEY=<groq-api-key>
```

Run each service in dev mode (separate terminals):

```bash
cd Auth && npm run dev       # :3001
cd User && npm run dev       # :3002
cd wardrobe && npm run dev   # :3003
cd ai && npm run dev         # :3004  
cd gateway && npm run dev    # :3000
```

Hit everything through the gateway at `http://localhost:3000`.


## Tech stack

Node.js · Express 5 · MongoDB / Mongoose · JWT · bcrypt · Groq SDK · http-proxy-middleware
