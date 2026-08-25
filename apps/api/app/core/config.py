from functools import lru_cache
from typing import List, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """Application settings and configuration."""
    APP_NAME: str = "SentinelIQ"
    APP_ENV: str = "development"
    APP_VERSION: str = "0.1.0"
    APP_DEBUG: bool = False

    DATABASE_URL: str
    DATABASE_URL_SYNC: Optional[str] = None
    REDIS_URL: str

    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    CORS_ORIGINS: List[str] = []
    API_V1_PREFIX: str = "/api/v1"

    OLLAMA_BASE_URL: Optional[str] = None
    OLLAMA_MODEL: Optional[str] = None

    LOG_LEVEL: str = "INFO"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

@lru_cache()
def get_settings() -> Settings:
    """Get cached application settings."""
    return Settings()
