import enum
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from sqlalchemy import Boolean, DateTime, Enum, Float, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin, TenantMixin


class AnomalySeverity(str, enum.Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"


class IncidentStatus(str, enum.Enum):
    DETECTED = "DETECTED"
    TRIAGING = "TRIAGING"
    INVESTIGATING = "INVESTIGATING"
    EVIDENCE_READY = "EVIDENCE_READY"
    RECOMMENDATION_READY = "RECOMMENDATION_READY"
    AWAITING_APPROVAL = "AWAITING_APPROVAL"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    ACTION_EXECUTED = "ACTION_EXECUTED"
    MEASURING = "MEASURING"
    RESOLVED = "RESOLVED"
    FAILED = "FAILED"


class MetricDefinition(Base, TimestampMixin, TenantMixin):
    """Semantic metrics definition layer."""
    __tablename__ = "metric_definitions"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    display_name: Mapped[str] = mapped_column(String, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    formula: Mapped[str] = mapped_column(String, nullable=False)  # e.g., SUM(net_amount), COUNT(DISTINCT customer_id)
    base_table: Mapped[str] = mapped_column(String, nullable=False, default="fact_sales")
    unit: Mapped[str] = mapped_column(String, nullable=False, default="USD")
    aggregation: Mapped[str] = mapped_column(String, nullable=False, default="SUM")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class Anomaly(Base, TimestampMixin, TenantMixin):
    """Detected metric anomaly."""
    __tablename__ = "anomalies"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    metric_name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True, nullable=False)
    observed_value: Mapped[float] = mapped_column(Float, nullable=False)
    expected_value: Mapped[float] = mapped_column(Float, nullable=False)
    anomaly_score: Mapped[float] = mapped_column(Float, nullable=False)  # e.g., z-score or isolation forest score
    severity: Mapped[AnomalySeverity] = mapped_column(
        Enum(AnomalySeverity), nullable=False, default=AnomalySeverity.MEDIUM
    )
    dimensions: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)
    evidence: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)
    is_investigated: Mapped[bool] = mapped_column(Boolean, default=False)


class Forecast(Base, TimestampMixin, TenantMixin):
    """Time-series forecast and revenue-at-risk projection."""
    __tablename__ = "forecasts"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    metric_name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    horizon_days: Mapped[int] = mapped_column(Integer, nullable=False, default=30)
    model_name: Mapped[str] = mapped_column(String, nullable=False, default="ExponentialSmoothing")
    baseline_mae: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    forecast_points: Mapped[List[Dict[str, Any]]] = mapped_column(JSON, nullable=False)
    revenue_at_risk: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    confidence_interval: Mapped[float] = mapped_column(Float, nullable=False, default=0.95)


class Incident(Base, TimestampMixin, TenantMixin):
    """Business or data incident with autonomous investigation lifecycle."""
    __tablename__ = "incidents"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    title: Mapped[str] = mapped_column(String, nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[IncidentStatus] = mapped_column(
        Enum(IncidentStatus), nullable=False, default=IncidentStatus.DETECTED
    )
    severity: Mapped[AnomalySeverity] = mapped_column(
        Enum(AnomalySeverity), nullable=False, default=AnomalySeverity.MEDIUM
    )
    affected_kpi: Mapped[str] = mapped_column(String, nullable=False)
    impact_estimate: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    root_cause_candidate: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    evidence_graph: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)
    recommendation: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    confidence_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
