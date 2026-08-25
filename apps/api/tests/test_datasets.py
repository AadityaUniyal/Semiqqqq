import uuid
import pytest
from app.models.dataset import Dataset, DatasetStatus
from app.schemas.dataset import DatasetCreate, DatasetRead, DatasetValidationResult


def test_dataset_schema_validation():
    """Verify dataset Pydantic schemas."""
    data = DatasetCreate(
        name="Test Retail Dataset",
        description="Dataset for testing",
        file_type="csv",
        load_sample_data=True,
    )
    assert data.name == "Test Retail Dataset"
    assert data.load_sample_data is True
    assert data.file_type == "csv"


def test_dataset_validation_result():
    """Verify dataset validation result formatting."""
    res = DatasetValidationResult(
        dataset_id=uuid.uuid4(),
        is_valid=True,
        row_count=5000,
        column_count=8,
        quality_score=0.985,
        issues_found=[],
        pii_columns_detected=["customer_email"],
    )
    assert res.is_valid is True
    assert res.quality_score == 0.985
    assert len(res.pii_columns_detected) == 1
