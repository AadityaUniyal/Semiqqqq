import asyncio
from logging.config import fileConfig
from sqlalchemy import engine_from_config
from sqlalchemy import pool
from sqlalchemy.ext.asyncio import AsyncEngine
from alembic import context
from app.core.config import get_settings
from app.models import Base

# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# add your model's MetaData object here
# for 'autogenerate' support
target_metadata = Base.metadata

settings = get_settings()

def get_url():
    """Get the synchronous database URL for Alembic."""
    return settings.DATABASE_URL_SYNC or settings.DATABASE_URL.replace("+asyncpg", "")

def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = get_url()
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()

def do_run_migrations(connection):
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()

async def run_async_migrations() -> None:
    """In this scenario we need to create an Engine
    and associate a connection with the context."""
    
    # We create a standard Sync engine from the synchronous URL
    # or an AsyncEngine. Since Alembic requires a sync connection or we use async driver.
    # It's recommended to use the sync engine for Alembic, but we can also wrap async.
    
    connectable = engine_from_config(
        {"sqlalchemy.url": get_url()},
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        do_run_migrations(connection)

def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    import asyncio
    # Just running sync for alembic using psycopg2 or similar is easiest, 
    # but since we only have asyncpg, let's just use it sync or via asyncio wrapper if needed.
    # Actually, Alembic 1.13 supports async properly. Let's configure it.
    
    connectable = context.config.attributes.get("connection", None)
    if connectable is None:
        # Use sync URL for migrations to keep it simple, or async engine.
        connectable = engine_from_config(
            {"sqlalchemy.url": get_url()},
            prefix="sqlalchemy.",
            poolclass=pool.NullPool,
        )
        with connectable.connect() as connection:
            do_run_migrations(connection)
    else:
        do_run_migrations(connectable)

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
