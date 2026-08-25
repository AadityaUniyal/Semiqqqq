from typing import List
import uuid
from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.membership import Membership, Role
from app.repositories.membership_repository import membership_repo
from app.repositories.organization_repository import organization_repo
from app.repositories.user_repository import user_repo


class MembershipService:
    """Service handling organization membership operations."""

    async def add_member(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        email: str,
        role: Role,
        requesting_user_id: uuid.UUID,
    ) -> Membership:
        """Add a new member to an organization."""
        org = await organization_repo.get_by_id(db, org_id)
        if not org:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Organization not found",
            )

        req_membership = await membership_repo.get_user_membership(
            db, requesting_user_id, org_id
        )
        if not req_membership or req_membership.role not in (
            Role.OWNER,
            Role.ADMIN,
            Role.SUPER_ADMIN,
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions to add members",
            )

        if role == Role.OWNER and req_membership.role != Role.OWNER and req_membership.role != Role.SUPER_ADMIN:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only organization owners can assign the OWNER role",
            )

        normalized_email = email.strip().lower()
        target_user = await user_repo.get_by_email(db, normalized_email)
        if not target_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found with specified email",
            )

        existing_membership = await membership_repo.get_user_membership(
            db, target_user.id, org_id
        )
        if existing_membership and existing_membership.is_active:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="User is already a member of this organization",
            )

        if existing_membership and not existing_membership.is_active:
            membership = await membership_repo.update(
                db, existing_membership, is_active=True, role=role
            )
        else:
            membership = await membership_repo.create(
                db, user_id=target_user.id, organization_id=org_id, role=role
            )

        await db.commit()
        # Fetch fresh with user relation
        refreshed = await membership_repo.get_by_id(db, membership.id)
        return refreshed or membership

    async def update_member_role(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        member_id: uuid.UUID,
        new_role: Role,
        requesting_user_id: uuid.UUID,
    ) -> Membership:
        """Update the role of an existing organization member."""
        req_membership = await membership_repo.get_user_membership(
            db, requesting_user_id, org_id
        )
        if not req_membership or req_membership.role not in (
            Role.OWNER,
            Role.ADMIN,
            Role.SUPER_ADMIN,
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions to modify members",
            )

        target_membership = await membership_repo.get_by_id(db, member_id)
        if not target_membership or target_membership.organization_id != org_id:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Membership not found in this organization",
            )

        if target_membership.user_id == requesting_user_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="You cannot change your own role",
            )

        if new_role == Role.OWNER and req_membership.role != Role.OWNER and req_membership.role != Role.SUPER_ADMIN:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only organization owners can grant the OWNER role",
            )

        if target_membership.role == Role.OWNER and req_membership.role != Role.OWNER and req_membership.role != Role.SUPER_ADMIN:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Cannot modify role of an organization OWNER",
            )

        updated_membership = await membership_repo.update(
            db, target_membership, role=new_role
        )
        await db.commit()
        refreshed = await membership_repo.get_by_id(db, updated_membership.id)
        return refreshed or updated_membership

    async def remove_member(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        member_id: uuid.UUID,
        requesting_user_id: uuid.UUID,
    ) -> None:
        """Remove a member from an organization."""
        req_membership = await membership_repo.get_user_membership(
            db, requesting_user_id, org_id
        )
        if not req_membership or req_membership.role not in (
            Role.OWNER,
            Role.ADMIN,
            Role.SUPER_ADMIN,
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions to remove members",
            )

        target_membership = await membership_repo.get_by_id(db, member_id)
        if not target_membership or target_membership.organization_id != org_id:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Membership not found in this organization",
            )

        if target_membership.role == Role.OWNER and req_membership.role != Role.OWNER and req_membership.role != Role.SUPER_ADMIN:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Cannot remove an organization OWNER",
            )

        # Check if the user is the only OWNER
        if target_membership.role == Role.OWNER:
            all_members = await membership_repo.list_for_org(db, org_id)
            owner_count = sum(1 for m in all_members if m.role == Role.OWNER and m.is_active)
            if owner_count <= 1:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Cannot remove the only owner of an organization",
                )

        await membership_repo.delete(db, target_membership)
        await db.commit()

    async def list_members(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        requesting_user_id: uuid.UUID,
    ) -> List[Membership]:
        """List all active members in an organization."""
        membership = await membership_repo.get_user_membership(
            db, requesting_user_id, org_id
        )
        if not membership or not membership.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: you are not a member of this organization",
            )

        return await membership_repo.list_for_org(db, org_id)


membership_service = MembershipService()
