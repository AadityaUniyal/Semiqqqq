import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.schemas.intelligence import AnomalyRead, ForecastRead
from app.services.ml_service import ml_service

router = APIRouter(prefix="/orgs/{org_id}/predictions", tags=["predictions"])


@router.get(
    "/anomalies",
    response_model=List[AnomalyRead],
    status_code=status.HTTP_200_OK,
    summary="List detected metric anomalies",
)
async def list_anomalies(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("incident:read")),
    db: AsyncSession = Depends(get_db),
) -> List[AnomalyRead]:
    """Retrieve statistical and Isolation Forest anomalies detected across monitored KPIs."""
    return await ml_service.list_anomalies(db, org_id)


@router.get(
    "/forecast",
    response_model=ForecastRead,
    status_code=status.HTTP_200_OK,
    summary="Get metric time-series forecast and revenue at risk",
)
async def get_forecast(
    org_id: uuid.UUID,
    metric_name: str = Query("revenue", description="Target metric name"),
    horizon_days: int = Query(30, ge=7, le=90, description="Forecast horizon in days"),
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> ForecastRead:
    """Compute time-series projection with 95% confidence intervals and estimated revenue at risk."""
    return await ml_service.get_forecast(
        db=db,
        org_id=org_id,
        metric_name=metric_name,
        horizon_days=horizon_days,
    )
