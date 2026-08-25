import uuid
import pytest
from app.ai.sql_safety import SQLSafetyValidator
from app.ai.critic import AICritic
from app.models.decision import DecisionStatus
from app.models.intelligence import IncidentStatus


def test_sql_safety_validator_accepts_clean_select():
    """Verify safe SELECT queries are permitted."""
    sql = "SELECT id, net_amount FROM fact_sales WHERE organization_id = 'test-org'"
    is_safe, msg = SQLSafetyValidator.validate(sql)
    assert is_safe is True


def test_sql_safety_validator_blocks_dml_and_ddl():
    """Verify DDL and DML statements are strictly rejected."""
    drop_sql = "DROP TABLE fact_sales"
    is_safe, msg = SQLSafetyValidator.validate(drop_sql)
    assert is_safe is False
    assert "SELECT" in msg

    update_sql = "UPDATE fact_sales SET net_amount = 0"
    is_safe, msg = SQLSafetyValidator.validate(update_sql)
    assert is_safe is False


def test_sql_safety_enforces_limit():
    """Verify automatic limit clause injection."""
    sql = "SELECT * FROM dim_customers"
    safe_sql = SQLSafetyValidator.enforce_limit(sql, 50)
    assert "LIMIT 50" in safe_sql


def test_ai_critic_evaluation():
    """Verify AI Critic outputs calibrated confidence and checks evidence."""
    question = "Why did revenue drop in London?"
    sql = "SELECT * FROM fact_sales"
    results = [{"region": "London", "sales": 58400}]
    conclusion = "Revenue dropped due to London fulfillment delays."

    passed, confidence, caveats, summary = AICritic.evaluate(
        question, sql, results, conclusion
    )
    assert passed is True
    assert 0.0 <= confidence <= 100.0
    assert "Critic evaluation passed" in summary
