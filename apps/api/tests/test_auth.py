import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.core.security import create_access_token, hash_password, verify_password


def test_password_hashing():
    """Verify password hashing and verification."""
    password = "SecurePassword123!"
    hashed = hash_password(password)
    assert hashed != password
    assert verify_password(password, hashed) is True
    assert verify_password("WrongPassword", hashed) is False


def test_jwt_token_generation_and_decoding():
    """Verify JWT access and refresh token creation and decoding."""
    from app.core.security import decode_token, create_refresh_token

    payload = {"sub": "12345678-1234-5678-1234-567812345678", "email": "test@sentineliq.internal"}
    token = create_access_token(payload)
    decoded = decode_token(token)

    assert decoded["sub"] == payload["sub"]
    assert decoded["email"] == payload["email"]
    assert decoded["type"] == "access"

    refresh = create_refresh_token(payload)
    decoded_refresh = decode_token(refresh)
    assert decoded_refresh["sub"] == payload["sub"]
    assert decoded_refresh["type"] == "refresh"


@pytest.mark.asyncio
async def test_unauthenticated_request_fails():
    """Verify that protected endpoints reject unauthenticated requests with 401."""
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        response = await ac.get("/api/v1/auth/me")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_invalid_token_fails():
    """Verify that requests with invalid bearer token fail with 401."""
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        response = await ac.get(
            "/api/v1/auth/me",
            headers={"Authorization": "Bearer invalid.jwt.token"},
        )
    assert response.status_code == 401
