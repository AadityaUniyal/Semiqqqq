import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, ConfigDict
from app.models.intelligence import AnomalySeverity, IncidentStatus


class MetricQueryRequest(BaseModel):
    metric_name: str
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    group_by: Optional[str] = None  # day, week, month, region, category
    filters: Optional[Dict[str, Any]] = None


class MetricQueryResult(BaseModel):
    metric_name: str
    total_value: float
    unit: str
    time_series: List[Dict[str, Any]]
    change_pct: Optional[float] = None


class KPIOverview(BaseModel):
    revenue: float
    revenue_change_pct: float
    orders_count: int
    orders_change_pct: float
    active_customers: int
    customers_change_pct: float
    conversion_rate: float
    conversion_change_pct: float
    revenue_at_risk: float
    active_incidents_count: int
    data_quality_score: float


class AnomalyRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    metric_name: str
    timestamp: datetime
    observed_value: float
    expected_value: float
    anomaly_score: float
    severity: AnomalySeverity
    dimensions: Dict[str, Any]
    evidence: Dict[str, Any]
    is_investigated: bool
    created_at: datetime


class ForecastRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    metric_name: str
    horizon_days: int
    model_name: str
    baseline_mae: Optional[float] = None
    forecast_points: List[Dict[str, Any]]
    revenue_at_risk: Optional[float] = None
    confidence_interval: float
    created_at: datetime


class IncidentRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    title: str
    summary: str
    status: IncidentStatus
    severity: AnomalySeverity
    affected_kpi: str
    impact_estimate: Optional[float] = None
    root_cause_candidate: Optional[str] = None
    evidence_graph: Dict[str, Any]
    recommendation: Optional[str] = None
    confidence_score: Optional[float] = None
    created_at: datetime
    updated_at: datetime
