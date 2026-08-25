import uuid
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.schemas.intelligence import IncidentRead
from app.services.incident_service import incident_service

router = APIRouter(prefix="/orgs/{org_id}/incidents", tags=["incidents"])


@router.get(
    "",
    response_model=List[IncidentRead],
    status_code=status.HTTP_200_OK,
    summary="List organization incidents",
)
async def list_incidents(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("incident:read")),
    db: AsyncSession = Depends(get_db),
) -> List[IncidentRead]:
    """Fetch all active and resolved business/data incidents."""
    return await incident_service.list_incidents(db, org_id)


@router.get(
    "/{incident_id}",
    response_model=IncidentRead,
    status_code=status.HTTP_200_OK,
    summary="Get incident details and evidence graph",
)
async def get_incident(
    org_id: uuid.UUID,
    incident_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("incident:read")),
    db: AsyncSession = Depends(get_db),
) -> IncidentRead:
    """Fetch detailed incident telemetry, root cause hypotheses, and evidence."""
    return await incident_service.get_incident(db, org_id, incident_id)


@router.post(
    "/{incident_id}/investigate",
    response_model=IncidentRead,
    status_code=status.HTTP_200_OK,
    summary="Trigger autonomous investigation workflow",
)
async def trigger_investigation(
    org_id: uuid.UUID,
    incident_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("incident:investigate")),
    db: AsyncSession = Depends(get_db),
) -> IncidentRead:
    """Execute autonomous multi-step diagnostic investigation on the incident."""
    return await incident_service.trigger_investigation(db, org_id, incident_id)
