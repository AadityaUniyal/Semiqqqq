from typing import Optional, Set
import uuid
from fastapi import Depends, HTTPException, Path, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.membership import Membership, Role
from app.models.user import User
from app.repositories.membership_repository import membership_repo
from app.services.auth_service import auth_service

http_bearer = HTTPBearer(auto_error=False)

ROLE_PERMISSIONS: dict[Role, Set[str]] = {
    Role.SUPER_ADMIN: {"*"},  # all permissions
    Role.OWNER: {
        "organization:read",
        "organization:update",
        "members:read",
        "members:manage",
        "dataset:read",
        "dataset:create",
        "dataset:delete",
        "analytics:run",
        "ai:query",
        "incident:read",
        "incident:investigate",
        "recommendation:read",
        "decision:approve",
        "decision:reject",
        "action:execute",
        "audit:read",
        "system:read",
    },
    Role.ADMIN: {
        "organization:read",
        "organization:update",
        "members:read",
        "members:manage",
        "dataset:read",
        "dataset:create",
        "dataset:delete",
        "analytics:run",
        "ai:query",
        "incident:read",
        "incident:investigate",
        "recommendation:read",
        "decision:approve",
        "decision:reject",
        "audit:read",
    },
    Role.ANALYST: {
        "organization:read",
        "members:read",
        "dataset:read",
        "dataset:create",
        "analytics:run",
        "ai:query",
        "incident:read",
        "incident:investigate",
        "recommendation:read",
    },
    Role.VIEWER: {
        "organization:read",
        "members:read",
        "dataset:read",
        "incident:read",
        "recommendation:read",
    },
}


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(http_bearer),
    db: AsyncSession = Depends(get_db),
) -> User:
    """Extract and validate JWT token from Bearer header to resolve current user."""
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return await auth_service.get_current_user_from_token(
        db, credentials.credentials
    )


async def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Verify that the current authenticated user is active."""
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive user account",
        )
    return current_user


class RequirePermission:
    """Dependency callable to verify user membership and RBAC permissions in an organization."""

    def __init__(self, *permissions: str) -> None:
        self.permissions = set(permissions)

    async def __call__(
        self,
        org_id: uuid.UUID = Path(..., description="Organization ID"),
        current_user: User = Depends(get_current_active_user),
        db: AsyncSession = Depends(get_db),
    ) -> Membership:
        """Evaluate user permissions for the specified organization."""
        if current_user.is_superuser:
            membership = await membership_repo.get_user_membership(
                db, current_user.id, org_id
            )
            if membership:
                return membership
            # Synthetic superuser membership representation
            return Membership(
                id=uuid.uuid4(),
                user_id=current_user.id,
                organization_id=org_id,
                role=Role.SUPER_ADMIN,
                is_active=True,
            )

        membership = await membership_repo.get_user_membership(
            db, current_user.id, org_id
        )
        if not membership or not membership.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden: you are not a member of this organization",
            )

        role_perms = ROLE_PERMISSIONS.get(membership.role, set())
        if "*" not in role_perms and not self.permissions.issubset(role_perms):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions for this operation",
            )

        return membership
