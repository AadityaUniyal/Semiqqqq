from typing import List
import uuid
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission, get_current_active_user
from app.models.membership import Membership
from app.models.user import User
from app.schemas.auth import MessageResponse
from app.schemas.membership import (
    MembershipCreate,
    MembershipRead,
    MembershipUpdate,
)
from app.services.membership_service import membership_service

router = APIRouter(prefix="/orgs/{org_id}/members", tags=["members"])


@router.get(
    "",
    response_model=List[MembershipRead],
    status_code=status.HTTP_200_OK,
    summary="List organization members",
    dependencies=[Depends(RequirePermission("members:read"))],
)
async def list_members(
    org_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> List[Membership]:
    """List all members of the specified organization."""
    return await membership_service.list_members(
        db=db,
        org_id=org_id,
        requesting_user_id=current_user.id,
    )


@router.post(
    "",
    response_model=MembershipRead,
    status_code=status.HTTP_201_CREATED,
    summary="Add member to organization",
    dependencies=[Depends(RequirePermission("members:manage"))],
)
async def add_member(
    org_id: uuid.UUID,
    payload: MembershipCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> Membership:
    """Invite and add a user to the organization by email."""
    return await membership_service.add_member(
        db=db,
        org_id=org_id,
        email=payload.email,
        role=payload.role,
        requesting_user_id=current_user.id,
    )


@router.patch(
    "/{member_id}",
    response_model=MembershipRead,
    status_code=status.HTTP_200_OK,
    summary="Update member role",
    dependencies=[Depends(RequirePermission("members:manage"))],
)
async def update_member_role(
    org_id: uuid.UUID,
    member_id: uuid.UUID,
    payload: MembershipUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> Membership:
    """Update role of an organization member."""
    return await membership_service.update_member_role(
        db=db,
        org_id=org_id,
        member_id=member_id,
        new_role=payload.role,
        requesting_user_id=current_user.id,
    )


@router.delete(
    "/{member_id}",
    response_model=MessageResponse,
    status_code=status.HTTP_200_OK,
    summary="Remove member from organization",
    dependencies=[Depends(RequirePermission("members:manage"))],
)
async def remove_member(
    org_id: uuid.UUID,
    member_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    """Remove a member from the organization."""
    await membership_service.remove_member(
        db=db,
        org_id=org_id,
        member_id=member_id,
        requesting_user_id=current_user.id,
    )
    return MessageResponse(message="Member removed successfully")
