from fastapi import APIRouter
from app.api.v1.endpoints import (
    admin,
    ai,
    analytics,
    audit,
    auth,
    datasets,
    decisions,
    events,
    health,
    incidents,
    jobs,
    lineage,
    members,
    metrics,
    organizations,
    predictions,
    simulations,
)

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(events.router)
api_router.include_router(auth.router)
api_router.include_router(organizations.router)
api_router.include_router(members.router)
api_router.include_router(datasets.router)
api_router.include_router(metrics.router)
api_router.include_router(lineage.router)
api_router.include_router(jobs.router)
api_router.include_router(analytics.router)
api_router.include_router(predictions.router)
api_router.include_router(incidents.router)
api_router.include_router(ai.router)
api_router.include_router(decisions.router)
api_router.include_router(simulations.router)
api_router.include_router(audit.router)
api_router.include_router(admin.router)
