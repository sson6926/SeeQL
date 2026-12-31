import json
from collections import Counter
from collections.abc import Hashable
from datetime import UTC, datetime, time, timedelta
from decimal import Decimal, InvalidOperation
from hashlib import sha256
from typing import Any

from domain.models import ResultSet


class ResultComparator:
    def compare(self, expected: ResultSet, actual: ResultSet) -> bool:
        if [name.casefold() for name in expected.columns] != [
            name.casefold() for name in actual.columns
        ]:
            return False

        return Counter(self._normalize_row(row) for row in expected.rows) == Counter(
            self._normalize_row(row) for row in actual.rows
        )

    def fingerprint(self, result: ResultSet) -> str:
        columns = [name.casefold() for name in result.columns]
        rows = Counter(self._encode(self._normalize_row(row)) for row in result.rows)
        payload = self._encode((columns, sorted(rows.items())))
        return sha256(payload.encode("ascii")).hexdigest()

    @staticmethod
    def _encode(value: object) -> str:
        return json.dumps(value, default=ResultComparator._encode_value, separators=(",", ":"))

    @staticmethod
    def _encode_value(value: object) -> object:
        # Type tags from _normalize_value distinguish strings from these encodings.
        if isinstance(value, Decimal):
            return "0" if value.is_zero() else str(value)
        if isinstance(value, (bytes, bytearray, memoryview)):
            return bytes(value).hex()
        if isinstance(value, datetime) and value.utcoffset() is not None:
            return value.astimezone(UTC).isoformat()
        if isinstance(value, time) and (offset := value.utcoffset()) is not None:
            clock = timedelta(
                hours=value.hour, minutes=value.minute, seconds=value.second,
                microseconds=value.microsecond,
            )
            return (clock - offset) // timedelta(microseconds=1)
        return str(value)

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
        if isinstance(value, (bytearray, memoryview)):
            return (type(value).__name__, bytes(value))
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
