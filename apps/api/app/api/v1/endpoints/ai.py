import uuid
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.services.ai_service import AIQueryRequest, AIQueryResponse, ai_service

router = APIRouter(prefix="/orgs/{org_id}/ai", tags=["ai"])


@router.post(
    "/query",
    response_model=AIQueryResponse,
    status_code=status.HTTP_200_OK,
    summary="Ask AI Analyst a natural-language business question",
)
async def query_ai_analyst(
    org_id: uuid.UUID,
    payload: AIQueryRequest,
    membership: Membership = Depends(RequirePermission("ai:query")),
    db: AsyncSession = Depends(get_db),
) -> AIQueryResponse:
    """Execute analytical planning, safe SQL queries, tool calling, and AI Critic evaluation."""
    return await ai_service.execute_query(
        db=db,
        org_id=org_id,
        prompt=payload.prompt,
    )
