from collections import Counter
from collections.abc import Hashable
from decimal import Decimal, InvalidOperation
from typing import Any

from seeql_judge.domain.models import ResultSet


class ResultComparator:
    def compare(self, expected: ResultSet, actual: ResultSet) -> bool:
        if [name.casefold() for name in expected.columns] != [
            name.casefold() for name in actual.columns
        ]:
            return False

        return Counter(self._normalize_row(row) for row in expected.rows) == Counter(
            self._normalize_row(row) for row in actual.rows
        )

    def _normalize_row(self, row: list[Any]) -> tuple[Hashable, ...]:
        return tuple(self._normalize_value(value) for value in row)

    def _normalize_value(self, value: Any) -> Hashable:
        if value is None:
            return ("null",)
        if isinstance(value, bool):
            return ("bool", value)
        if isinstance(value, (int, float, Decimal)):
            try:
                decimal = Decimal(str(value))
                if decimal.is_nan():
                    return ("number", "nan")
                return ("number", decimal.normalize())
            except InvalidOperation:
                return ("number", str(value))
        if isinstance(value, bytes):
            return ("bytes", value)
        if isinstance(value, (list, tuple)):
            return ("sequence", tuple(self._normalize_value(item) for item in value))
        if isinstance(value, dict):
            return (
                "mapping",
                tuple(
                    sorted((str(key), self._normalize_value(item)) for key, item in value.items())
                ),
            )
        if isinstance(value, Hashable):
            return (type(value).__name__, value)
        return (type(value).__name__, repr(value))
