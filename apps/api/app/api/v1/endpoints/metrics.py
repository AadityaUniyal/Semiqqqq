import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.intelligence import MetricDefinition
from app.models.membership import Membership

router = APIRouter(prefix="/orgs/{org_id}/metrics", tags=["metrics"])


class MetricDefinitionCreate(BaseModel):
    name: str
    display_name: str
    description: Optional[str] = None
    formula: str
    base_table: str = "fact_sales"
    unit: str = "USD"
    aggregation: str = "SUM"


class MetricDefinitionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    name: str
    display_name: str
    description: Optional[str] = None
    formula: str
    base_table: str
    unit: str
    aggregation: str
    is_active: bool


@router.get(
    "",
    response_model=List[MetricDefinitionRead],
    status_code=status.HTTP_200_OK,
    summary="List approved semantic metric definitions",
)
async def list_metric_definitions(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> List[MetricDefinitionRead]:
    """Fetch all approved semantic metrics governed by the organization."""
    stmt = (
        select(MetricDefinition)
        .where(MetricDefinition.organization_id == org_id)
        .order_by(MetricDefinition.name.asc())
    )
    res = await db.execute(stmt)
    metrics = list(res.scalars().all())

    if not metrics:
        # Seed canonical metrics
        m1 = MetricDefinition(
            organization_id=org_id,
            name="revenue",
            display_name="Gross Revenue (GMV)",
            description="Total monetary transaction value generated across all sales invoices.",
            formula="SUM(net_amount)",
            base_table="fact_sales",
            unit="USD",
            aggregation="SUM",
        )
        m2 = MetricDefinition(
            organization_id=org_id,
            name="orders",
            display_name="Total Order Count",
            description="Count of distinct completed sales transactions.",
            formula="COUNT(DISTINCT invoice_no)",
            base_table="fact_sales",
            unit="Orders",
            aggregation="COUNT",
        )
        m3 = MetricDefinition(
            organization_id=org_id,
            name="active_customers",
            display_name="Active Customers",
            description="Count of unique customer accounts placing at least one order.",
            formula="COUNT(DISTINCT customer_id)",
            base_table="fact_sales",
            unit="Customers",
            aggregation="COUNT",
        )
        m4 = MetricDefinition(
            organization_id=org_id,
            name="average_order_value",
            display_name="Average Order Value (AOV)",
            description="Mean monetary spend per completed invoice.",
            formula="SUM(net_amount) / NULLIF(COUNT(DISTINCT invoice_no), 0)",
            base_table="fact_sales",
            unit="USD",
            aggregation="CALCULATED",
        )
        db.add_all([m1, m2, m3, m4])
        await db.commit()
        metrics = [m1, m2, m3, m4]

    return metrics


@router.post(
    "",
    response_model=MetricDefinitionRead,
    status_code=status.HTTP_201_CREATED,
    summary="Define a new semantic metric",
)
async def create_metric_definition(
    org_id: uuid.UUID,
    payload: MetricDefinitionCreate,
    membership: Membership = Depends(RequirePermission("analytics:run")),
    db: AsyncSession = Depends(get_db),
) -> MetricDefinitionRead:
    """Create a new governed business metric in the semantic layer."""
    metric = MetricDefinition(
        organization_id=org_id,
        name=payload.name,
        display_name=payload.display_name,
        description=payload.description,
        formula=payload.formula,
        base_table=payload.base_table,
        unit=payload.unit,
        aggregation=payload.aggregation,
    )
    db.add(metric)
    await db.commit()
    await db.refresh(metric)
    return metric
