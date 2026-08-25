from datetime import datetime
from pydantic import BaseModel

class HealthResponse(BaseModel):
    """Schema for the health check response."""
    status: str
    timestamp: datetime
    version: str

class VersionResponse(BaseModel):
    """Schema for the version response."""
    version: str
    api_version: str
    environment: str
