import uuid
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import RequirePermission
from app.models.membership import Membership
from app.schemas.dataset import (
    DatasetCreate,
    DatasetProfileRead,
    DatasetRead,
    DatasetValidationResult,
)
from app.services.dataset_service import dataset_service

router = APIRouter(prefix="/orgs/{org_id}/datasets", tags=["datasets"])


@router.get(
    "",
    response_model=List[DatasetRead],
    status_code=status.HTTP_200_OK,
    summary="List organization datasets",
)
async def list_datasets(
    org_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> List[DatasetRead]:
    """Retrieve all datasets owned by the organization."""
    return await dataset_service.list_datasets(db, org_id)


@router.post(
    "",
    response_model=DatasetRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create or ingest a new dataset",
)
async def create_dataset(
    org_id: uuid.UUID,
    payload: DatasetCreate,
    membership: Membership = Depends(RequirePermission("dataset:create")),
    db: AsyncSession = Depends(get_db),
) -> DatasetRead:
    """Register or ingest a new dataset with optional sample retail data generation."""
    return await dataset_service.create_dataset(
        db=db,
        org_id=org_id,
        name=payload.name,
        description=payload.description,
        file_type=payload.file_type,
        load_sample_data=payload.load_sample_data,
    )


@router.get(
    "/{dataset_id}",
    response_model=DatasetRead,
    status_code=status.HTTP_200_OK,
    summary="Get dataset details and column metadata",
)
async def get_dataset(
    org_id: uuid.UUID,
    dataset_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> DatasetRead:
    """Fetch detailed metadata for a specific dataset."""
    return await dataset_service.get_dataset(db, org_id, dataset_id)


@router.post(
    "/{dataset_id}/profile",
    response_model=DatasetProfileRead,
    status_code=status.HTTP_200_OK,
    summary="Trigger statistical profiling for a dataset",
)
async def profile_dataset(
    org_id: uuid.UUID,
    dataset_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> DatasetProfileRead:
    """Compute and store statistical profiling and data quality indicators."""
    return await dataset_service.profile_dataset(db, org_id, dataset_id)


@router.post(
    "/{dataset_id}/validate",
    response_model=DatasetValidationResult,
    status_code=status.HTTP_200_OK,
    summary="Validate dataset schema and check for PII",
)
async def validate_dataset(
    org_id: uuid.UUID,
    dataset_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:read")),
    db: AsyncSession = Depends(get_db),
) -> DatasetValidationResult:
    """Run data quality and PII scans on dataset columns."""
    return await dataset_service.validate_dataset(db, org_id, dataset_id)


@router.delete(
    "/{dataset_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a dataset",
)
async def delete_dataset(
    org_id: uuid.UUID,
    dataset_id: uuid.UUID,
    membership: Membership = Depends(RequirePermission("dataset:delete")),
    db: AsyncSession = Depends(get_db),
) -> None:
    """Delete a dataset and associated columns, profiles, and lineage."""
    await dataset_service.delete_dataset(db, org_id, dataset_id)
