from datetime import datetime
from typing import Optional
import uuid
from pydantic import BaseModel, ConfigDict, EmailStr
from app.models.membership import Role
from app.schemas.user import UserRead


class MembershipCreate(BaseModel):
    """Schema for adding a member to an organization."""
    email: EmailStr
    role: Role = Role.VIEWER


class MembershipRead(BaseModel):
    """Schema for reading organization membership data."""
    id: uuid.UUID
    user_id: uuid.UUID
    organization_id: uuid.UUID
    role: Role
    is_active: bool
    created_at: datetime
    user: Optional[UserRead] = None

    model_config = ConfigDict(from_attributes=True)


class MembershipUpdate(BaseModel):
    """Schema for updating a member's role."""
    role: Role
