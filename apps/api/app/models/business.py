import uuid
from datetime import date, datetime
from typing import Optional
from sqlalchemy import Boolean, Date, DateTime, Float, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, TimestampMixin, TenantMixin


class DimCustomer(Base, TimestampMixin, TenantMixin):
    """Customer dimension table."""
    __tablename__ = "dim_customers"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    customer_code: Mapped[str] = mapped_column(String, index=True, nullable=False)
    name: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    country: Mapped[str] = mapped_column(String, nullable=False, default="United Kingdom")
    segment: Mapped[str] = mapped_column(String, nullable=False, default="Retail")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class DimProduct(Base, TimestampMixin, TenantMixin):
    """Product dimension table."""
    __tablename__ = "dim_products"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    sku: Mapped[str] = mapped_column(String, index=True, nullable=False)
    name: Mapped[str] = mapped_column(String, nullable=False)
    category: Mapped[str] = mapped_column(String, nullable=False, default="General")
    unit_price: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class DimRegion(Base, TimestampMixin, TenantMixin):
    """Region dimension table."""
    __tablename__ = "dim_regions"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    region_code: Mapped[str] = mapped_column(String, index=True, nullable=False)
    region_name: Mapped[str] = mapped_column(String, nullable=False)
    country: Mapped[str] = mapped_column(String, nullable=False)


class FactSales(Base, TimestampMixin, TenantMixin):
    """Canonical sales transactions fact table (UCI Online Retail II structure)."""
    __tablename__ = "fact_sales"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    invoice_no: Mapped[str] = mapped_column(String, index=True, nullable=False)
    invoice_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True, nullable=False)
    customer_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("dim_customers.id", ondelete="SET NULL"), nullable=True
    )
    product_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("dim_products.id", ondelete="SET NULL"), nullable=True
    )
    region_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("dim_regions.id", ondelete="SET NULL"), nullable=True
    )
    quantity: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    unit_price: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    total_amount: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    discount_amount: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    net_amount: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    is_cancelled: Mapped[bool] = mapped_column(Boolean, default=False)


class FactReturns(Base, TimestampMixin, TenantMixin):
    """Fact table for item returns and refunds."""
    __tablename__ = "fact_returns"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    return_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True, nullable=False)
    sales_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("fact_sales.id", ondelete="SET NULL"), nullable=True
    )
    product_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("dim_products.id", ondelete="SET NULL"), nullable=True
    )
    quantity_returned: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    refund_amount: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    reason: Mapped[Optional[str]] = mapped_column(String, nullable=True)
