import uuid
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.schemas.intelligence import KPIOverview, MetricQueryRequest, MetricQueryResult
from app.services.analytics_service import analytics_service

router = APIRouter(prefix="/orgs/{org_id}/analytics", tags=["analytics"])


@router.get(
    "/kpi",
    response_model=KPIOverview,
    status_code=status.HTTP_200_OK,
    summary="Get Control Tower executive KPI summary",
)
async def get_kpi_overview(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("organization:read")),
    db: AsyncSession = Depends(get_db),
) -> KPIOverview:
    """Compute high-level business health metrics, revenue, conversion, and active risks."""
    return await analytics_service.get_kpi_overview(db, org_id)


@router.post(
    "/query",
    response_model=MetricQueryResult,
    status_code=status.HTTP_200_OK,
    summary="Query semantic metric time-series",
)
async def query_metric(
    org_id: uuid.UUID,
    payload: MetricQueryRequest,
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> MetricQueryResult:
    """Execute time-series metric aggregation across dimensions."""
    return await analytics_service.query_metric(
        db=db,
        org_id=org_id,
        metric_name=payload.metric_name,
        start_date=payload.start_date,
        end_date=payload.end_date,
        group_by=payload.group_by,
    )
