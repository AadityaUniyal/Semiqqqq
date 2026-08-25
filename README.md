# SentinelIQ — Autonomous Business Control Tower

> Continuously monitor business data, detect anomalies, investigate root causes, forecast impact, recommend governed actions, and measure whether those actions worked.

## Overview

SentinelIQ is a production-grade, multi-tenant SaaS Business Control Tower that combines data analytics, machine learning, and AI agents into a closed-loop intelligence system.

**This is NOT a chatbot. This is NOT a static dashboard.**

## Architecture

```
USER → Next.js UI → FastAPI API → PostgreSQL / Redis / Ollama
                                       ↓
                              Intelligence Engine
                        (Anomaly → Investigation → Recommendation → Action → Outcome)
```

## Tech Stack

| Layer       | Technology                                          |
|-------------|-----------------------------------------------------|
| Frontend    | Next.js, TypeScript, Tailwind CSS, shadcn/ui, R3F   |
| Backend     | Python, FastAPI, Pydantic, SQLAlchemy 2.x, Alembic  |
| Database    | PostgreSQL (Neon), Redis                             |
| Analytics   | Pandas, Polars, NumPy, SciPy, scikit-learn, XGBoost |
| AI          | Ollama (local LLM), custom tool-based agents         |
| Infra       | Docker, AWS ECS/Fargate, S3, CloudWatch              |

## Quick Start

### Prerequisites
- Python 3.12+
- Node.js 20+
- Redis
- PostgreSQL (Neon recommended)
- Docker & Docker Compose (optional for local dev)

### Setup

```bash
# Clone the repository
git clone <repo-url> && cd sentineliq

# Copy environment configuration
cp .env.example .env
# Edit .env with your actual values

# Backend
cd apps/api
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000

# Frontend
cd apps/web
npm install
npm run dev

# Or use Docker Compose
docker-compose up
```

## Project Structure

```
sentineliq/
├── apps/
│   ├── web/          # Next.js frontend
│   ├── api/          # FastAPI backend
│   └── worker/       # Celery workers
├── packages/         # Shared packages
├── data/             # Sample & synthetic data
├── infra/            # Docker & cloud config
├── scripts/          # Dev scripts
├── docs/             # Documentation
├── tests/            # Integration, E2E, load, security tests
└── docker-compose.yml
```

## Security

SentinelIQ follows OWASP Top 10:2025 and OWASP API Security Top 10:2023 baselines. See [SECURITY.md](SECURITY.md) for details.

## License

Proprietary — All rights reserved.
