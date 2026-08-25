import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.models.dataset import Dataset, DatasetColumn, DatasetProfile, DatasetStatus


class DatasetRepository:
    """Repository for dataset persistence operations."""

    async def get_by_id(
        self, db: AsyncSession, dataset_id: uuid.UUID, org_id: uuid.UUID
    ) -> Optional[Dataset]:
        """Fetch dataset by ID ensuring tenant isolation."""
        stmt = (
            select(Dataset)
            .where(Dataset.id == dataset_id, Dataset.organization_id == org_id)
            .options(selectinload(Dataset.columns), selectinload(Dataset.profiles))
        )
        result = await db.execute(stmt)
        return result.scalar_one_or_none()

    async def list_for_org(
        self, db: AsyncSession, org_id: uuid.UUID
    ) -> List[Dataset]:
        """List all datasets owned by an organization."""
        stmt = (
            select(Dataset)
            .where(Dataset.organization_id == org_id)
            .options(selectinload(Dataset.columns), selectinload(Dataset.profiles))
            .order_by(Dataset.created_at.desc())
        )
        result = await db.execute(stmt)
        return list(result.scalars().all())

    async def create(
        self,
        db: AsyncSession,
        org_id: uuid.UUID,
        name: str,
        description: Optional[str] = None,
        file_type: str = "csv",
        file_path: Optional[str] = None,
        file_size_bytes: Optional[int] = None,
        status: DatasetStatus = DatasetStatus.PENDING,
    ) -> Dataset:
        """Create a new dataset record."""
        dataset = Dataset(
            organization_id=org_id,
            name=name,
            description=description,
            file_type=file_type,
            file_path=file_path,
            file_size_bytes=file_size_bytes,
            status=status,
        )
        db.add(dataset)
        await db.commit()
        await db.refresh(dataset)
        return dataset

    async def update(
        self, db: AsyncSession, dataset: Dataset, **kwargs
    ) -> Dataset:
        """Update dataset attributes."""
        for key, value in kwargs.items():
            if hasattr(dataset, key):
                setattr(dataset, key, value)
        await db.commit()
        await db.refresh(dataset)
        return dataset

    async def delete(self, db: AsyncSession, dataset: Dataset) -> None:
        """Delete dataset record."""
        await db.delete(dataset)
        await db.commit()


dataset_repo = DatasetRepository()
