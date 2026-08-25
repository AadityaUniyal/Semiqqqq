import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission, get_current_active_user
from app.models.decision import DecisionStatus
from app.models.membership import Membership
from app.models.user import User
from app.services.decision_service import decision_service

router = APIRouter(prefix="/orgs/{org_id}/decisions", tags=["decisions"])


class RecommendationRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    incident_id: Optional[uuid.UUID] = None
    problem_statement: str
    recommended_action: str
    expected_impact: str
    confidence_score: float
    risk_level: str
    reversibility: str
    action_plan: Dict[str, Any]
    rollback_plan: Dict[str, Any]
    status: DecisionStatus
    created_at: datetime


class DecisionActionRequest(BaseModel):
    justification: Optional[str] = None


class DecisionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    recommendation_id: uuid.UUID
    decided_by_user_id: uuid.UUID
    status: DecisionStatus
    justification: Optional[str] = None
    decision_timestamp: datetime


class OutcomeRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    recommendation_id: uuid.UUID
    metric_name: str
    baseline_value: float
    predicted_value: float
    actual_value: float
    accuracy_score: float
    outcome_summary: str
    is_successful: bool
    created_at: datetime


@router.get(
    "/recommendations",
    response_model=List[RecommendationRead],
    status_code=status.HTTP_200_OK,
    summary="List actionable AI recommendations",
)
async def list_recommendations(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("recommendation:read")),
    db: AsyncSession = Depends(get_db),
) -> List[RecommendationRead]:
    """Fetch all pending and historical recommendations."""
    return await decision_service.list_recommendations(db, org_id)


@router.post(
    "/recommendations/{rec_id}/approve",
    response_model=DecisionRead,
    status_code=status.HTTP_200_OK,
    summary="Approve recommendation and execute governed action",
)
async def approve_recommendation(
    org_id: uuid.UUID,
    rec_id: uuid.UUID,
    payload: Optional[DecisionActionRequest] = None,
    current_user: User = Depends(get_current_active_user),
    membership: Membership = Depends(RequirePermission("decision:approve")),
    db: AsyncSession = Depends(get_db),
) -> DecisionRead:
    """Approve a recommendation, trigger governed mitigation action, and initiate outcome measurement."""
    justification = payload.justification if payload else None
    return await decision_service.approve_recommendation(
        db=db,
        org_id=org_id,
        rec_id=rec_id,
        user_id=current_user.id,
        justification=justification,
    )


@router.post(
    "/recommendations/{rec_id}/reject",
    response_model=DecisionRead,
    status_code=status.HTTP_200_OK,
    summary="Reject recommendation with reason",
)
async def reject_recommendation(
    org_id: uuid.UUID,
    rec_id: uuid.UUID,
    payload: Optional[DecisionActionRequest] = None,
    current_user: User = Depends(get_current_active_user),
    membership: Membership = Depends(RequirePermission("decision:reject")),
    db: AsyncSession = Depends(get_db),
) -> DecisionRead:
    """Reject a recommendation and store operator feedback in the Decision Journal."""
    reason = payload.justification if payload else None
    return await decision_service.reject_recommendation(
        db=db,
        org_id=org_id,
        rec_id=rec_id,
        user_id=current_user.id,
        reason=reason,
    )


@router.get(
    "/outcomes",
    response_model=List[OutcomeRead],
    status_code=status.HTTP_200_OK,
    summary="List Decision Journal outcome measurements",
)
async def list_outcomes(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("audit:read")),
    db: AsyncSession = Depends(get_db),
) -> List[OutcomeRead]:
    """Retrieve post-action empirical results comparing predicted vs actual impact."""
    return await decision_service.list_outcomes(db, org_id)
