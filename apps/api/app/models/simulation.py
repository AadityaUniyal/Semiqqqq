import enum
import uuid
from datetime import datetime
from typing import Any, Dict, Optional
from sqlalchemy import Boolean, DateTime, Enum, Float, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from app.models.base import Base, TimestampMixin, TenantMixin


class ScenarioType(str, enum.Enum):
    DEMAND_SHOCK = "DEMAND_SHOCK"
    PRICE_INCREASE = "PRICE_INCREASE"
    PRICE_DECREASE = "PRICE_DECREASE"
    DELIVERY_DISRUPTION = "DELIVERY_DISRUPTION"
    INVENTORY_SHORTAGE = "INVENTORY_SHORTAGE"
    DUPLICATE_DATA_INJECTION = "DUPLICATE_DATA_INJECTION"
    SCHEMA_DRIFT = "SCHEMA_DRIFT"


class SimulationRun(Base, TimestampMixin, TenantMixin):
    """Simulation run record with hidden ground truth for AI benchmarking."""
    __tablename__ = "simulation_runs"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    name: Mapped[str] = mapped_column(String, nullable=False)
    scenario_type: Mapped[ScenarioType] = mapped_column(
        Enum(ScenarioType), nullable=False
    )
    severity_multiplier: Mapped[float] = mapped_column(Float, nullable=False, default=1.5)
    duration_hours: Mapped[int] = mapped_column(Integer, nullable=False, default=24)
    hidden_ground_truth: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False)
    ai_predicted_cause: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    ai_confidence_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    evaluation_match_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    is_completed: Mapped[bool] = mapped_column(Boolean, default=False)
