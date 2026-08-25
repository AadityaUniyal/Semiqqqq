from typing import Any, List, Optional
import uuid
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.models.membership import Membership, Role


class MembershipRepository:
    """Repository for Membership database operations."""

    async def get_by_id(
        self, db: AsyncSession, membership_id: uuid.UUID
    ) -> Optional[Membership]:
        """Fetch a membership by its UUID with loaded user."""
        stmt = (
            select(Membership)
            .options(selectinload(Membership.user))
            .where(Membership.id == membership_id)
        )
        result = await db.execute(stmt)
        return result.scalars().first()

    async def get_user_membership(
        self, db: AsyncSession, user_id: uuid.UUID, org_id: uuid.UUID
    ) -> Optional[Membership]:
        """Fetch membership record for a specific user and organization."""
        stmt = (
            select(Membership)
            .options(selectinload(Membership.user), selectinload(Membership.organization))
            .where(
                Membership.user_id == user_id,
                Membership.organization_id == org_id,
            )
        )
        result = await db.execute(stmt)
        return result.scalars().first()

    async def create(
        self,
        db: AsyncSession,
        user_id: uuid.UUID,
        org_id: uuid.UUID,
        role: Role = Role.VIEWER,
        is_active: bool = True,
    ) -> Membership:
        """Create a new membership linking a user to an organization."""
        membership = Membership(
            user_id=user_id,
            organization_id=org_id,
            role=role,
            is_active=is_active,
        )
        db.add(membership)
        await db.flush()
        await db.refresh(membership)
        # Load user relation
        stmt = (
            select(Membership)
            .options(selectinload(Membership.user), selectinload(Membership.organization))
            .where(Membership.id == membership.id)
        )
        result = await db.execute(stmt)
        return result.scalars().first() or membership

    async def update(
        self, db: AsyncSession, membership: Membership, **kwargs: Any
    ) -> Membership:
        """Update fields on an existing membership."""
        for key, value in kwargs.items():
            if hasattr(membership, key) and value is not None:
                setattr(membership, key, value)
        db.add(membership)
        await db.flush()
        await db.refresh(membership)
        return membership

    async def delete(self, db: AsyncSession, membership: Membership) -> None:
        """Delete a membership."""
        await db.delete(membership)
        await db.flush()

    async def list_for_org(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> List[Membership]:
        """List all active memberships in an organization with user details loaded."""
        stmt = (
            select(Membership)
            .options(selectinload(Membership.user))
            .where(Membership.organization_id == org_id, Membership.is_active.is_(True))
            .order_by(Membership.created_at.asc())
        )
        result = await db.execute(stmt)
        return list(result.scalars().all())

    async def list_for_user(
        self, db: AsyncSession, user_id: uuid.UUID
    ) -> List[Membership]:
        """List all active memberships for a user with organization details loaded."""
        stmt = (
            select(Membership)
            .options(selectinload(Membership.organization))
            .where(Membership.user_id == user_id, Membership.is_active.is_(True))
            .order_by(Membership.created_at.asc())
        )
        result = await db.execute(stmt)
        return list(result.scalars().all())


membership_repo = MembershipRepository()
