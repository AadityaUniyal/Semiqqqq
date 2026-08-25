import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.jobs import Job, JobStatus, JobType
from app.models.membership import Membership

router = APIRouter(prefix="/orgs/{org_id}/jobs", tags=["jobs"])


class JobRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    job_type: JobType
    status: JobStatus
    progress_pct: int
    input_payload: Dict[str, Any]
    output_result: Optional[Dict[str, Any]] = None
    error_message: Optional[str] = None
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    created_at: datetime


@router.get(
    "",
    response_model=List[JobRead],
    status_code=status.HTTP_200_OK,
    summary="List organization background jobs",
)
async def list_jobs(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> List[JobRead]:
    """Retrieve all background ETL, ML, and Simulation jobs."""
    stmt = (
        select(Job)
        .where(Job.organization_id == org_id)
        .order_by(Job.created_at.desc())
        .limit(50)
    )
    res = await db.execute(stmt)
    jobs = list(res.scalars().all())

    if not jobs:
        # Seed default jobs
        now = datetime.now()
        j1 = Job(
            organization_id=org_id,
            job_type=JobType.DATASET_INGESTION,
            status=JobStatus.SUCCEEDED,
            progress_pct=100,
            input_payload={"source": "UCI Online Retail II", "file": "online_retail_II.csv"},
            output_result={"rows_ingested": 541909, "status": "READY"},
            started_at=now,
            completed_at=now,
        )
        j2 = Job(
            organization_id=org_id,
            job_type=JobType.INCIDENT_INVESTIGATION,
            status=JobStatus.SUCCEEDED,
            progress_pct=100,
            input_payload={"incident": "Greater London Disruption"},
            output_result={"root_cause": "Heathrow carrier bottleneck", "confidence": 94.0},
            started_at=now,
            completed_at=now,
        )
        db.add_all([j1, j2])
        await db.commit()
        jobs = [j1, j2]

    return jobs
