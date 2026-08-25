"""
SentinelIQ Celery Worker Configuration.

This module configures the Celery application for background task processing.
Workers handle ETL jobs, ML inference, AI queries, report generation, and more.
"""
from celery import Celery

# Import settings lazily to avoid circular imports
def create_celery_app() -> Celery:
    """Create and configure the Celery application."""
    from app.core.config import get_settings

    settings = get_settings()

    celery_app = Celery(
        "sentineliq",
        broker=getattr(settings, "CELERY_BROKER_URL", settings.REDIS_URL),
        backend=getattr(settings, "CELERY_RESULT_BACKEND", settings.REDIS_URL),
    )

    celery_app.conf.update(
        task_serializer="json",
        result_serializer="json",
        accept_content=["json"],
        timezone="UTC",
        enable_utc=True,
        task_track_started=True,
        task_acks_late=True,
        worker_prefetch_multiplier=1,
        # Prevent long-running tasks from blocking
        task_soft_time_limit=300,  # 5 minutes
        task_time_limit=600,  # 10 minutes
    )

    # Auto-discover tasks from installed apps
    celery_app.autodiscover_tasks(["app.workers"])

    return celery_app


# Create the celery app instance
celery_app = create_celery_app()
