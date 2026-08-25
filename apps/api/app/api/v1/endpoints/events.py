import asyncio
import json
import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, status
from fastapi.responses import StreamingResponse

router = APIRouter(prefix="/events", tags=["events"])


@router.get(
    "/stream",
    summary="Realtime Server-Sent Events (SSE) telemetry stream",
)
async def event_stream() -> StreamingResponse:
    """Stream realtime system events, live incident alerts, and simulation ticks via SSE."""

    async def event_generator():
        tick = 0
        while True:
            tick += 1
            now = datetime.now(timezone.utc).isoformat()

            # Yield periodic heartbeat / telemetry pulse
            event_data = {
                "event_id": str(uuid.uuid4()),
                "timestamp": now,
                "type": "TELEMETRY_PULSE",
                "payload": {
                    "live_revenue_rate": 84200.0 + (tick % 5 * 120.0),
                    "active_incidents": 3,
                    "quality_index": 98.4,
                    "latency_ms": 24.0 + (tick % 3),
                },
            }

            yield f"data: {json.dumps(event_data)}\n\n"
            await asyncio.sleep(4)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
