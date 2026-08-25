from fastapi import APIRouter
from app.api.v1.endpoints import auth, datasets, health, members, organizations

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router)
api_router.include_router(organizations.router)
api_router.include_router(members.router)
api_router.include_router(datasets.router)
