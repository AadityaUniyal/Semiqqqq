from typing import List
import uuid
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission, get_current_active_user
from app.models.organization import Organization
from app.models.user import User
from app.schemas.organization import (
    OrganizationCreate,
    OrganizationRead,
    OrganizationUpdate,
)
from app.services.organization_service import organization_service

router = APIRouter(prefix="/orgs", tags=["organizations"])


@router.post(
    "",
    response_model=OrganizationRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new organization",
)
async def create_organization(
    payload: OrganizationCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> Organization:
    """Create a new organization with the current user as OWNER."""
    return await organization_service.create_organization(
        db=db,
        name=payload.name,
        slug=payload.slug,
        description=payload.description,
        owner_user_id=current_user.id,
    )


@router.get(
    "",
    response_model=List[OrganizationRead],
    status_code=status.HTTP_200_OK,
    summary="List organizations for current user",
)
async def list_organizations(
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> List[Organization]:
    """Retrieve all organizations where the authenticated user is a member."""
    return await organization_service.list_user_organizations(
        db=db,
        user_id=current_user.id,
    )


@router.get(
    "/{org_id}",
    response_model=OrganizationRead,
    status_code=status.HTTP_200_OK,
    summary="Get organization details",
    dependencies=[Depends(RequirePermission("organization:read"))],
)
async def get_organization(
    org_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> Organization:
    """Retrieve organization details by UUID."""
    return await organization_service.get_organization(
        db=db,
        org_id=org_id,
        user_id=current_user.id,
    )


@router.patch(
    "/{org_id}",
    response_model=OrganizationRead,
    status_code=status.HTTP_200_OK,
    summary="Update organization details",
    dependencies=[Depends(RequirePermission("organization:update"))],
)
async def update_organization(
    org_id: uuid.UUID,
    payload: OrganizationUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> Organization:
    """Update organization name or description."""
    update_data = payload.model_dump(exclude_unset=True)
    return await organization_service.update_organization(
        db=db,
        org_id=org_id,
        user_id=current_user.id,
        **update_data,
    )
