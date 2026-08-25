import enum
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from sqlalchemy import Boolean, DateTime, Enum, Float, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin, TenantMixin


class JobStatus(str, enum.Enum):
    QUEUED = "QUEUED"
    RUNNING = "RUNNING"
    SUCCEEDED = "SUCCEEDED"
    FAILED = "FAILED"
    CANCELLED = "CANCELLED"
    RETRYING = "RETRYING"


class JobType(str, enum.Enum):
    DATASET_INGESTION = "DATASET_INGESTION"
    DATASET_PROFILING = "DATASET_PROFILING"
    DATA_QUALITY_SCAN = "DATA_QUALITY_SCAN"
    ANOMALY_DETECTION = "ANOMALY_DETECTION"
    FORECAST_COMPUTATION = "FORECAST_COMPUTATION"
    INCIDENT_INVESTIGATION = "INCIDENT_INVESTIGATION"
    SIMULATION_REPLAY = "SIMULATION_REPLAY"
    OUTCOME_MEASUREMENT = "OUTCOME_MEASUREMENT"


class Job(Base, TimestampMixin, TenantMixin):
    """Background asynchronous task execution record."""
    __tablename__ = "jobs"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    job_type: Mapped[JobType] = mapped_column(Enum(JobType), nullable=False)
    status: Mapped[JobStatus] = mapped_column(
        Enum(JobStatus), nullable=False, default=JobStatus.QUEUED
    )
    progress_pct: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    input_payload: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)
    output_result: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)
    error_message: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    started_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    retry_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    max_retries: Mapped[int] = mapped_column(Integer, nullable=False, default=3)
