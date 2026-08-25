import uuid
from typing import Any, Dict, Optional
from sqlalchemy import Boolean, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from app.models.base import Base, TimestampMixin, TenantMixin


class LineageNode(Base, TimestampMixin, TenantMixin):
    """Represents an entity in the data lineage and dependency graph."""
    __tablename__ = "lineage_nodes"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    node_key: Mapped[str] = mapped_column(String, index=True, nullable=False)
    node_type: Mapped[str] = mapped_column(String, nullable=False)  # source, staging, canonical, metric, dashboard, model, incident, recommendation
    label: Mapped[str] = mapped_column(String, nullable=False)
    attributes: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)


class LineageEdge(Base, TimestampMixin, TenantMixin):
    """Represents a directed data flow or dependency between lineage nodes."""
    __tablename__ = "lineage_edges"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    source_node_key: Mapped[str] = mapped_column(String, nullable=False)
    target_node_key: Mapped[str] = mapped_column(String, nullable=False)
    relation_type: Mapped[str] = mapped_column(String, nullable=False, default="transforms_to")
