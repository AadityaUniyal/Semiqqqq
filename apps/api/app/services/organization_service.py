from typing import Any, List, Optional
import uuid
from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.membership import Role
from app.models.organization import Organization
from app.repositories.membership_repository import membership_repo
from app.repositories.organization_repository import organization_repo


class OrganizationService:
    """Service handling organization management and membership binding."""

    async def create_organization(
        self,
        db: AsyncSession,
        name: str,
        slug: str,
        description: Optional[str] = None,
        owner_user_id: uuid.UUID = None,
    ) -> Organization:
        """Create a new organization and assign the creator as OWNER."""
        normalized_slug = slug.strip().lower()
        existing = await organization_repo.get_by_slug(db, normalized_slug)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Organization with slug '{normalized_slug}' already exists",
            )

        org = await organization_repo.create(
            db=db,
            name=name,
            slug=normalized_slug,
            description=description,
        )

        if owner_user_id:
            await membership_repo.create(
                db=db,
                user_id=owner_user_id,
                organization_id=org.id,
                role=Role.OWNER,
            )

        await db.commit()
        await db.refresh(org)
        return org

    async def get_organization(
        self, db: AsyncSession, org_id: uuid.UUID, user_id: uuid.UUID
    ) -> Organization:
        """Retrieve an organization if the requesting user is a member."""
        org = await organization_repo.get_by_id(db, org_id)
        if not org:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Organization not found",
            )

        membership = await membership_repo.get_user_membership(db, user_id, org_id)
        if not membership or not membership.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: you are not a member of this organization",
            )

        return org

    async def update_organization(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        user_id: uuid.UUID,
        **kwargs: Any,
    ) -> Organization:
        """Update organization details if the user is an OWNER or ADMIN."""
        org = await organization_repo.get_by_id(db, org_id)
        if not org:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Organization not found",
            )

        membership = await membership_repo.get_user_membership(db, user_id, org_id)
        if not membership or not membership.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: you are not a member of this organization",
            )

        if membership.role not in (Role.OWNER, Role.ADMIN, Role.SUPER_ADMIN):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions to update organization",
            )

        updated_org = await organization_repo.update(db, org, **kwargs)
        await db.commit()
        await db.refresh(updated_org)
        return updated_org

    async def list_user_organizations(
        self, db: AsyncSession, user_id: uuid.UUID
    ) -> List[Organization]:
        """List all organizations in which the user has active membership."""
        return await organization_repo.list_for_user(db, user_id)


organization_service = OrganizationService()
