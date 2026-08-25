import uuid
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.models.simulation import ScenarioType
from app.services.simulation_service import simulation_service

router = APIRouter(prefix="/orgs/{org_id}/simulations", tags=["simulations"])


class SimulationCreate(BaseModel):
    name: str
    scenario_type: ScenarioType
    severity: float = 1.5
    duration_hours: int = 24


class SimulationRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    name: str
    scenario_type: ScenarioType
    severity_multiplier: float
    duration_hours: int
    hidden_ground_truth: Dict[str, Any]
    ai_predicted_cause: Optional[str] = None
    ai_confidence_score: Optional[float] = None
    evaluation_match_score: Optional[float] = None
    is_completed: bool


@router.get(
    "",
    response_model=List[SimulationRead],
    status_code=status.HTTP_200_OK,
    summary="List simulation scenarios and AI benchmark runs",
)
async def list_simulations(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> List[SimulationRead]:
    """Retrieve historical and active simulation runs."""
    return await simulation_service.list_simulations(db, org_id)


@router.post(
    "",
    response_model=SimulationRead,
    status_code=status.HTTP_201_CREATED,
    summary="Trigger a new business scenario simulation",
)
async def create_simulation(
    org_id: uuid.UUID,
    payload: SimulationCreate,
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> SimulationRead:
    """Inject a simulated business event and evaluate autonomous AI diagnostic accuracy against hidden ground truth."""
    return await simulation_service.create_simulation(
        db=db,
        org_id=org_id,
        name=payload.name,
        scenario_type=payload.scenario_type,
        severity=payload.severity,
        duration_hours=payload.duration_hours,
    )
