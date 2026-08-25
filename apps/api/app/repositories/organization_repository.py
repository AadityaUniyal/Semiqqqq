from typing import Any, List, Optional
import uuid
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.membership import Membership
from app.models.organization import Organization


class OrganizationRepository:
    """Repository for Organization database operations."""

    async def get_by_id(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> Optional[Organization]:
        """Fetch an organization by its UUID."""
        stmt = select(Organization).where(Organization.id == org_id)
        result = await db.execute(stmt)
        return result.scalars().first()

    async def get_by_slug(
        self, db: AsyncSession, slug: str
    ) -> Optional[Organization]:
        """Fetch an organization by its unique slug."""
        stmt = select(Organization).where(Organization.slug == slug)
        result = await db.execute(stmt)
        return result.scalars().first()

    async def create(
        self,
        db: AsyncSession,
        name: str,
        slug: str,
        description: Optional[str] = None,
        is_active: bool = True,
    ) -> Organization:
        """Create a new organization record."""
        org = Organization(
            name=name,
            slug=slug,
            description=description,
            is_active=is_active,
        )
        db.add(org)
        await db.flush()
        await db.refresh(org)
        return org

    async def update(
        self, db: AsyncSession, org: Organization, **kwargs: Any
    ) -> Organization:
        """Update fields on an existing organization."""
        for key, value in kwargs.items():
            if hasattr(org, key) and value is not None:
                setattr(org, key, value)
        db.add(org)
        await db.flush()
        await db.refresh(org)
        return org

    async def list_for_user(
        self, db: AsyncSession, user_id: uuid.UUID
    ) -> List[Organization]:
        """List all organizations where user has an active membership."""
        stmt = (
            select(Organization)
            .join(Membership, Membership.organization_id == Organization.id)
            .where(Membership.user_id == user_id, Membership.is_active.is_(True))
            .order_by(Organization.created_at.desc())
        )
        result = await db.execute(stmt)
        return list(result.scalars().all())


organization_repo = OrganizationRepository()
