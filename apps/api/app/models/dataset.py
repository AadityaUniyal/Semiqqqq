import enum
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
from sqlalchemy import Boolean, DateTime, Enum, Float, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin, TenantMixin


class DatasetStatus(str, enum.Enum):
    PENDING = "PENDING"
    UPLOADING = "UPLOADING"
    PROCESSING = "PROCESSING"
    PROFILED = "PROFILED"
    READY = "READY"
    FAILED = "FAILED"


class Dataset(Base, TimestampMixin, TenantMixin):
    """Dataset metadata record."""
    __tablename__ = "datasets"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    name: Mapped[str] = mapped_column(String, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    file_type: Mapped[str] = mapped_column(String, nullable=False, default="csv")  # csv, xlsx, parquet, synthetic
    file_path: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    file_size_bytes: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    row_count: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    column_count: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    status: Mapped[DatasetStatus] = mapped_column(
        Enum(DatasetStatus), nullable=False, default=DatasetStatus.PENDING
    )
    schema_metadata: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)
    quality_score: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    columns: Mapped[List["DatasetColumn"]] = relationship(
        "DatasetColumn", back_populates="dataset", cascade="all, delete-orphan"
    )
    profiles: Mapped[List["DatasetProfile"]] = relationship(
        "DatasetProfile", back_populates="dataset", cascade="all, delete-orphan"
    )


class DatasetColumn(Base, TimestampMixin, TenantMixin):
    """Metadata for columns in an ingested dataset."""
    __tablename__ = "dataset_columns"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    dataset_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("datasets.id", ondelete="CASCADE"), nullable=False
    )
    name: Mapped[str] = mapped_column(String, nullable=False)
    data_type: Mapped[str] = mapped_column(String, nullable=False)
    is_nullable: Mapped[bool] = mapped_column(Boolean, default=True)
    unique_count: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    null_count: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    sample_values: Mapped[Optional[List[Any]]] = mapped_column(JSON, nullable=True)
    is_pii: Mapped[bool] = mapped_column(Boolean, default=False)
    pii_type: Mapped[Optional[str]] = mapped_column(String, nullable=True)

    dataset: Mapped["Dataset"] = relationship("Dataset", back_populates="columns")


class DatasetProfile(Base, TimestampMixin, TenantMixin):
    """Automated statistical profiling and quality metrics of a dataset."""
    __tablename__ = "dataset_profiles"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    dataset_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("datasets.id", ondelete="CASCADE"), nullable=False
    )
    completeness_score: Mapped[float] = mapped_column(Float, nullable=False, default=1.0)
    uniqueness_score: Mapped[float] = mapped_column(Float, nullable=False, default=1.0)
    validity_score: Mapped[float] = mapped_column(Float, nullable=False, default=1.0)
    freshness_score: Mapped[float] = mapped_column(Float, nullable=False, default=1.0)
    overall_quality_score: Mapped[float] = mapped_column(Float, nullable=False, default=1.0)
    profile_summary: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)

    dataset: Mapped["Dataset"] = relationship("Dataset", back_populates="profiles")
