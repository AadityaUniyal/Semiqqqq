from app.core.dependencies import ROLE_PERMISSIONS
from app.models.membership import Role


def test_role_hierarchy_permissions():
    """Test that higher roles possess required permissions and viewer is restricted."""
    owner_perms = ROLE_PERMISSIONS[Role.OWNER]
    admin_perms = ROLE_PERMISSIONS[Role.ADMIN]
    analyst_perms = ROLE_PERMISSIONS[Role.ANALYST]
    viewer_perms = ROLE_PERMISSIONS[Role.VIEWER]

    # Owner has management + execute
    assert "members:manage" in owner_perms
    assert "action:execute" in owner_perms
    assert "decision:approve" in owner_perms

    # Admin has manage and approve
    assert "members:manage" in admin_perms
    assert "decision:approve" in admin_perms
    assert "action:execute" not in admin_perms

    # Analyst cannot manage members or approve decisions
    assert "analytics:run" in analyst_perms
    assert "ai:query" in analyst_perms
    assert "members:manage" not in analyst_perms
    assert "decision:approve" not in analyst_perms

    # Viewer has read only
    assert "dataset:read" in viewer_perms
    assert "ai:query" not in viewer_perms
    assert "dataset:create" not in viewer_perms
    assert "members:manage" not in viewer_perms
