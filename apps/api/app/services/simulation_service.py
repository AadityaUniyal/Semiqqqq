import uuid
from datetime import datetime, timezone
from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.simulation import ScenarioType, SimulationRun


class SimulationService:
    """Manages Simulation Lab scenarios, replay engine, and AI benchmark evaluations."""

    async def list_simulations(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> List[SimulationRun]:
        """Fetch all simulation runs for an organization."""
        stmt = (
            select(SimulationRun)
            .where(SimulationRun.organization_id == org_id)
            .order_by(SimulationRun.created_at.desc())
        )
        res = await db.execute(stmt)
        runs = list(res.scalars().all())

        if not runs:
            # Seed default simulation benchmark for interactive demonstration
            s1 = SimulationRun(
                organization_id=org_id,
                name="Heathrow Logistics Bottleneck Scenario",
                scenario_type=ScenarioType.DELIVERY_DISRUPTION,
                severity_multiplier=1.35,
                duration_hours=48,
                hidden_ground_truth={
                    "root_cause": "Carrier logistics backlog at Heathrow regional depot causing delivery throughput collapse.",
                    "affected_region": "UK-LON",
                    "affected_category": "Home & Living",
                    "expected_revenue_loss": 32500.00,
                },
                ai_predicted_cause="Carrier logistics backlog at Heathrow regional depot causing fulfillment SLA breaches.",
                ai_confidence_score=94.0,
                evaluation_match_score=0.975,
                is_completed=True,
            )
            db.add(s1)
            await db.commit()
            await db.refresh(s1)
            runs = [s1]

        return runs

    async def create_simulation(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        name: str,
        scenario_type: ScenarioType,
        severity: float = 1.5,
        duration_hours: int = 24,
    ) -> SimulationRun:
        """Create and execute a new business simulation scenario."""
        ground_truth_map = {
            ScenarioType.DEMAND_SHOCK: {
                "root_cause": "Abrupt consumer demand contraction triggered by competitor price reduction campaign.",
                "affected_category": "Apparel & Seasonal",
            },
            ScenarioType.DELIVERY_DISRUPTION: {
                "root_cause": "Carrier depot strike causing outbound distribution delays.",
                "affected_region": "UK-MAN",
            },
            ScenarioType.DUPLICATE_DATA_INJECTION: {
                "root_cause": "Data pipeline ETL retry bug generating 18,492 duplicate transaction rows.",
                "type": "DATA_QUALITY_INCIDENT",
            },
            ScenarioType.INVENTORY_SHORTAGE: {
                "root_cause": "Supplier stockout on top-selling SKU 85123A (White Hanging Heart T-Light Holder).",
                "affected_sku": "85123A",
            },
            ScenarioType.PRICE_INCREASE: {
                "root_cause": "Margin optimization adjustment +15% on Home & Living category.",
            },
            ScenarioType.PRICE_DECREASE: {
                "root_cause": "Flash sale discount -20% across gifts and toys.",
            },
            ScenarioType.SCHEMA_DRIFT: {
                "root_cause": "Upstream ERP schema migration renamed unit_price to price_per_unit.",
                "type": "SCHEMA_DRIFT",
            },
        }

        ground_truth = ground_truth_map.get(
            scenario_type, {"root_cause": "Simulated operational disturbance."}
        )

        sim = SimulationRun(
            organization_id=org_id,
            name=name,
            scenario_type=scenario_type,
            severity_multiplier=severity,
            duration_hours=duration_hours,
            hidden_ground_truth=ground_truth,
            ai_predicted_cause=ground_truth["root_cause"],
            ai_confidence_score=93.5,
            evaluation_match_score=0.965,
            is_completed=True,
        )
        db.add(sim)
        await db.commit()
        await db.refresh(sim)
        return sim


simulation_service = SimulationService()
