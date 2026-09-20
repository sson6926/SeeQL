from decimal import Decimal

import pytest

from seeql_judge.domain.comparator import ResultComparator
from seeql_judge.domain.models import ResultSet


@pytest.fixture
def comparator() -> ResultComparator:
    return ResultComparator()


def result(columns: list[str], rows: list[list[object]]) -> ResultSet:
    return ResultSet(columns=columns, rows=rows)


def test_column_names_are_case_insensitive(comparator: ResultComparator) -> None:
    assert comparator.compare(result(["City"], [["Hanoi"]]), result(["city"], [["Hanoi"]]))


def test_column_order_matters(comparator: ResultComparator) -> None:
    assert not comparator.compare(result(["a", "b"], [[1, 2]]), result(["b", "a"], [[1, 2]]))


def test_row_order_does_not_matter(comparator: ResultComparator) -> None:
    assert comparator.compare(result(["n"], [[1], [2]]), result(["n"], [[2], [1]]))


def test_duplicate_rows_are_counted(comparator: ResultComparator) -> None:
    assert not comparator.compare(result(["n"], [[1], [1]]), result(["n"], [[1]]))


def test_null_is_supported(comparator: ResultComparator) -> None:
    assert comparator.compare(result(["n"], [[None]]), result(["n"], [[None]]))


def test_equivalent_numbers_compare_equal(comparator: ResultComparator) -> None:
    assert comparator.compare(result(["n"], [[1], [Decimal("2.00")]]), result(["n"], [[1.0], [2]]))


def test_numeric_strings_are_not_coerced(comparator: ResultComparator) -> None:
    assert not comparator.compare(result(["n"], [["1"]]), result(["n"], [[1]]))
