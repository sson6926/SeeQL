TOPIC_GROUPS = {
    "BASIC": (
        "BASIC",
        "ORDER BY",
        "MATH",
        "ROUND",
        "BITWISE",
        "COALESCE",
        "NULL HANDLING",
    ),
    "FILTERING": ("FILTERING", "FILTER", "WHERE", "WHERE CLAUSE", "LIKE"),
    "JOIN": ("JOIN", "LEFT JOIN", "SELF JOIN", "CROSS JOIN"),
    "AGGREGATION": ("AGGREGATION", "GROUP BY", "HAVING"),
    "SUBQUERY": ("SUBQUERY",),
    "CTE": ("CTE",),
    "RECURSIVE CTE": ("RECURSIVE", "RECURSIVE CTE"),
    "WINDOW FUNCTION": (
        "WINDOW FUNCTION",
        "RANK",
        "RANKING",
        "DENSE RANK",
        "LEAD",
        "CUMULATIVE SUM",
        "ISLANDS AND GAPS",
    ),
    "CONDITIONAL": (
        "CASE WHEN",
        "CONDITIONAL",
        "CONDITIONAL LOGIC",
        "CONDITIONAL STATEMENT",
    ),
    "SET OPERATION": ("UNION", "UNION ALL"),
    "STRING": (
        "STRING",
        "STRING FUNCTION",
        "STRING MANIPULATION",
        "STRING AGGREGATION",
        "REGEX",
        "REGULAR EXPRESSION",
    ),
    "DATE TIME": ("DATE TIME", "DATE FUNCTION"),
    "PIVOT": ("PIVOT", "UNPIVOT"),
    "PROCEDURAL": ("STORED PROCEDURE", "DYNAMIC SQL", "FUNCTION", "DELETE", "UPDATE"),
}

_LOOKUP = {raw: group for group, raws in TOPIC_GROUPS.items() for raw in raws}


def topic_group(topic: str) -> str:
    name = " ".join(str(topic).upper().split())
    return _LOOKUP.get(name, name)


def topic_groups(topics) -> tuple[str, ...]:
    groups = []
    for topic in topics or ():
        group = topic_group(topic)
        if group and group not in groups:
            groups.append(group)
    return tuple(groups) or ("BASIC",)