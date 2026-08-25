from datetime import datetime
from typing import Optional
import uuid
from pydantic import BaseModel, ConfigDict, Field


class OrganizationCreate(BaseModel):
    """Schema for creating an organization."""
    name: str = Field(..., min_length=1, max_length=255)
    slug: str = Field(
        ...,
        min_length=2,
        max_length=100,
        pattern=r"^[a-z0-9-]+$",
        description="Slug must contain only lowercase alphanumeric characters and hyphens",
    )
    description: Optional[str] = None


class OrganizationRead(BaseModel):
    """Schema for reading organization data."""
    id: uuid.UUID
    name: str
    slug: str
    description: Optional[str] = None
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class OrganizationUpdate(BaseModel):
    """Schema for updating organization data."""
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
