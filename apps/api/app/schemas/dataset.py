import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, ConfigDict
from app.models.dataset import DatasetStatus


class DatasetColumnRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    name: str
    data_type: str
    is_nullable: bool
    unique_count: Optional[int] = None
    null_count: Optional[int] = None
    sample_values: Optional[List[Any]] = None
    is_pii: bool = False
    pii_type: Optional[str] = None


class DatasetProfileRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    completeness_score: float
    uniqueness_score: float
    validity_score: float
    freshness_score: float
    overall_quality_score: float
    profile_summary: Dict[str, Any]
    created_at: datetime


class DatasetCreate(BaseModel):
    name: str
    description: Optional[str] = None
    file_type: str = "csv"
    load_sample_data: bool = False  # If True, generates realistic UCI Online Retail II dataset


class DatasetRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    organization_id: uuid.UUID
    name: str
    description: Optional[str] = None
    file_type: str
    file_size_bytes: Optional[int] = None
    row_count: Optional[int] = None
    column_count: Optional[int] = None
    status: DatasetStatus
    quality_score: Optional[float] = None
    created_at: datetime
    updated_at: datetime
    columns: Optional[List[DatasetColumnRead]] = None
    profiles: Optional[List[DatasetProfileRead]] = None


class DatasetValidationResult(BaseModel):
    dataset_id: uuid.UUID
    is_valid: bool
    row_count: int
    column_count: int
    quality_score: float
    issues_found: List[str]
    pii_columns_detected: List[str]
