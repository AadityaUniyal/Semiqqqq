import uuid
from typing import Any, Dict, List
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership

router = APIRouter(prefix="/orgs/{org_id}/lineage", tags=["lineage"])


class LineageGraphResponse(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


@router.get(
    "",
    response_model=LineageGraphResponse,
    status_code=status.HTTP_200_OK,
    summary="Get full end-to-end data lineage graph",
)
async def get_lineage_graph(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> LineageGraphResponse:
    """Retrieve topological graph representing end-to-end data lineage from source to recommendations."""
    nodes = [
        {"id": "source-1", "label": "UCI Online Retail II (CSV)", "type": "SOURCE", "category": "Data Layer"},
        {"id": "staging-1", "label": "Staging Ingestion Buffer", "type": "STAGING", "category": "ETL Layer"},
        {"id": "canonical-fact", "label": "fact_sales (PostgreSQL)", "type": "CANONICAL", "category": "Data Warehouse"},
        {"id": "canonical-dim-cust", "label": "dim_customers", "type": "CANONICAL", "category": "Data Warehouse"},
        {"id": "canonical-dim-prod", "label": "dim_products", "type": "CANONICAL", "category": "Data Warehouse"},
        {"id": "canonical-dim-reg", "label": "dim_regions", "type": "CANONICAL", "category": "Data Warehouse"},
        {"id": "metric-rev", "label": "Revenue & GMV Metric", "type": "METRIC", "category": "Semantic Layer"},
        {"id": "dashboard-tower", "label": "Control Tower Dashboard", "type": "DASHBOARD", "category": "UI Surface"},
        {"id": "model-anomaly", "label": "Anomaly Surveillance (Z-Score)", "type": "ML_MODEL", "category": "AI / ML Engine"},
        {"id": "incident-london", "label": "Greater London Incident #1", "type": "INCIDENT", "category": "Incident Center"},
        {"id": "rec-reroute", "label": "Carrier Reroute Action", "type": "RECOMMENDATION", "category": "Decision Center"},
    ]

    edges = [
        {"source": "source-1", "target": "staging-1", "label": "Raw Ingestion"},
        {"source": "staging-1", "target": "canonical-fact", "label": "Transformation & PII Masking"},
        {"source": "staging-1", "target": "canonical-dim-cust", "label": "Deduplication"},
        {"source": "staging-1", "target": "canonical-dim-prod", "label": "Catalog Mapping"},
        {"source": "staging-1", "target": "canonical-dim-reg", "label": "Geocoding"},
        {"source": "canonical-fact", "target": "metric-rev", "label": "Semantic Aggregation"},
        {"source": "metric-rev", "target": "dashboard-tower", "label": "Realtime Projection"},
        {"source": "metric-rev", "target": "model-anomaly", "label": "Baseline Monitoring"},
        {"source": "model-anomaly", "target": "incident-london", "label": "Automated Triage"},
        {"source": "incident-london", "target": "rec-reroute", "label": "AI Governed Proposal"},
    ]

    return LineageGraphResponse(nodes=nodes, edges=edges)
