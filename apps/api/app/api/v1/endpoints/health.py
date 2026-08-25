from datetime import datetime, timezone
from fastapi import APIRouter
from app.core.config import get_settings
from app.schemas.health import HealthResponse, VersionResponse

router = APIRouter()
settings = get_settings()

@router.get("/health", response_model=HealthResponse)
async def health_check() -> dict:
    """Return the health status of the API."""
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc),
        "version": settings.APP_VERSION
    }

@router.get("/version", response_model=VersionResponse)
async def version_check() -> dict:
    """Return the version information of the API."""
    return {
        "version": settings.APP_VERSION,
        "api_version": "v1",
        "environment": settings.APP_ENV
    }
