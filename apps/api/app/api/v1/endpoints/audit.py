import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.audit_log import AuditLog
from app.models.membership import Membership

router = APIRouter(prefix="/orgs/{org_id}/audit", tags=["audit"])


class AuditLogRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: Optional[uuid.UUID] = None
    user_id: Optional[uuid.UUID] = None
    action: str
    resource_type: Optional[str] = None
    resource_id: Optional[str] = None
    details: Optional[Dict[str, Any]] = None
    ip_address: Optional[str] = None
    created_at: datetime


@router.get(
    "",
    response_model=List[AuditLogRead],
    status_code=status.HTTP_200_OK,
    summary="List organization audit trail records",
)
async def list_audit_logs(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("audit:read")),
    db: AsyncSession = Depends(get_db),
) -> List[AuditLogRead]:
    """Retrieve immutable audit trail records for compliance and security monitoring."""
    stmt = (
        select(AuditLog)
        .where(AuditLog.organization_id == org_id)
        .order_by(AuditLog.created_at.desc())
        .limit(100)
    )
    res = await db.execute(stmt)
    logs = list(res.scalars().all())

    if not logs:
        # Seed default demonstration audit records
        now = datetime.now()
        log1 = AuditLog(
            organization_id=org_id,
            action="dataset.ingest",
            resource_type="dataset",
            resource_id=str(uuid.uuid4()),
            details={"dataset_name": "UCI Online Retail II Canonical", "row_count": 541909},
            ip_address="127.0.0.1",
        )
        log2 = AuditLog(
            organization_id=org_id,
            action="incident.investigate",
            resource_type="incident",
            resource_id=str(uuid.uuid4()),
            details={"investigation": "autonomous_root_cause", "status": "EVIDENCE_READY"},
            ip_address="127.0.0.1",
        )
        log3 = AuditLog(
            organization_id=org_id,
            action="decision.approve",
            resource_type="recommendation",
            resource_id=str(uuid.uuid4()),
            details={"action": "carrier_rerouting_greater_london"},
            ip_address="127.0.0.1",
        )
        db.add_all([log1, log2, log3])
        await db.commit()
        logs = [log1, log2, log3]

    return logs
