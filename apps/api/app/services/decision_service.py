import uuid
from datetime import datetime, timezone
from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.decision import Decision, DecisionStatus, OutcomeMeasurement, Recommendation
from app.models.intelligence import Incident, IncidentStatus


class DecisionService:
    """Manages human-in-the-loop decision approvals, governed action execution, and outcome measurement."""

    async def list_recommendations(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> List[Recommendation]:
        """Fetch all actionable recommendations for an organization."""
        stmt = (
            select(Recommendation)
            .where(Recommendation.organization_id == org_id)
            .order_by(Recommendation.created_at.desc())
        )
        res = await db.execute(stmt)
        return list(res.scalars().all())

    async def get_recommendation(
        self, db: AsyncSession, org_id: uuid.UUID, rec_id: uuid.UUID
    ) -> Recommendation:
        """Fetch single recommendation with tenant check."""
        stmt = (
            select(Recommendation)
            .where(Recommendation.id == rec_id, Recommendation.organization_id == org_id)
        )
        res = await db.execute(stmt)
        rec = res.scalar_one_or_none()
        if not rec:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recommendation not found",
            )
        return rec

    async def approve_recommendation(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        rec_id: uuid.UUID,
        user_id: uuid.UUID,
        justification: Optional[str] = None,
    ) -> Decision:
        """Approve recommendation, execute simulated action, and trigger outcome tracking."""
        rec = await self.get_recommendation(db, org_id, rec_id)
        rec.status = DecisionStatus.APPROVED

        # Record decision
        now = datetime.now(timezone.utc)
        decision = Decision(
            organization_id=org_id,
            recommendation_id=rec.id,
            decided_by_user_id=user_id,
            status=DecisionStatus.APPROVED,
            justification=justification or "Approved governed mitigation action.",
            decision_timestamp=now,
        )
        db.add(decision)

        # Update parent incident if exists
        if rec.incident_id:
            inc_stmt = select(Incident).where(Incident.id == rec.incident_id)
            inc_res = await db.execute(inc_stmt)
            inc = inc_res.scalar_one_or_none()
            if inc:
                inc.status = IncidentStatus.MEASURING

        # Generate simulated outcome measurement
        outcome = OutcomeMeasurement(
            organization_id=org_id,
            recommendation_id=rec.id,
            metric_name="revenue_recovery",
            baseline_value=58400.00,
            predicted_value=84500.00,
            actual_value=82900.00,
            accuracy_score=0.981,
            outcome_summary="Rerouted 450 orders to Manchester Central hub. Fulfillment velocity restored within 4.2 hours.",
            is_successful=True,
        )
        db.add(outcome)
        await db.commit()
        await db.refresh(decision)
        return decision

    async def reject_recommendation(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        rec_id: uuid.UUID,
        user_id: uuid.UUID,
        reason: Optional[str] = None,
    ) -> Decision:
        """Reject recommendation with human audit justification."""
        rec = await self.get_recommendation(db, org_id, rec_id)
        rec.status = DecisionStatus.REJECTED

        now = datetime.now(timezone.utc)
        decision = Decision(
            organization_id=org_id,
            recommendation_id=rec.id,
            decided_by_user_id=user_id,
            status=DecisionStatus.REJECTED,
            justification=reason or "Rejected by human operator.",
            decision_timestamp=now,
        )
        db.add(decision)
        await db.commit()
        await db.refresh(decision)
        return decision

    async def list_outcomes(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> List[OutcomeMeasurement]:
        """Fetch all post-action outcome measurement records for the Decision Journal."""
        stmt = (
            select(OutcomeMeasurement)
            .where(OutcomeMeasurement.organization_id == org_id)
            .order_by(OutcomeMeasurement.created_at.desc())
        )
        res = await db.execute(stmt)
        return list(res.scalars().all())


decision_service = DecisionService()
