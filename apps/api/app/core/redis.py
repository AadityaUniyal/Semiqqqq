import redis.asyncio as redis
from typing import AsyncGenerator
from app.core.config import get_settings

class RedisManager:
    """Manages Redis connection and client."""
    def __init__(self, url: str):
        self.url = url
        self.client = None

    async def connect(self) -> None:
        """Connect to Redis."""
        self.client = redis.from_url(self.url, decode_responses=True)

    async def disconnect(self) -> None:
        """Disconnect from Redis."""
        if self.client:
            await self.client.close()

    def get_client(self) -> redis.Redis:
        """Get the Redis client instance."""
        if not self.client:
            raise RuntimeError("Redis client is not connected.")
        return self.client

settings = get_settings()
redis_manager = RedisManager(settings.REDIS_URL)

async def get_redis() -> AsyncGenerator[redis.Redis, None]:
    """Dependency to get a Redis client."""
    if not redis_manager.client:
        await redis_manager.connect()
    yield redis_manager.get_client()
