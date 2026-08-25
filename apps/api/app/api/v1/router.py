from fastapi import APIRouter
from app.api.v1.endpoints import (
    analytics,
    auth,
    datasets,
    health,
    members,
    organizations,
    predictions,
)

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router)
api_router.include_router(organizations.router)
api_router.include_router(members.router)
api_router.include_router(datasets.router)
api_router.include_router(analytics.router)
api_router.include_router(predictions.router)
