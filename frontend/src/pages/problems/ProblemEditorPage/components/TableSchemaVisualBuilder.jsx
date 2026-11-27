import {useEffect, useRef, useState} from "react";
import {Box, Button, Typography} from "@mui/material";
import {Add} from "@mui/icons-material";
import {generateTableSql, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {TableSchemaCard} from "./TableSchemaCard.jsx";

const DEFAULT_INITIAL_TABLES = [
    {
        name: "Table1",
        columns: [
            {name: "id", type: "INT", isPrimaryKey: true, isNotNull: true, isAutoIncrement: true},
            {name: "name", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
        ]
    }
];

export const TableSchemaVisualBuilder = ({
    initialSql = "",
    supportedDialects = ["MYSQL"],
    syncSignal = 0,
    onApplySchemas
}) => {
    const [tables, setTables] = useState(() => {
        const parsed = parseTablesFromSql(initialSql);
        return parsed && parsed.length > 0 ? parsed : DEFAULT_INITIAL_TABLES;
    });
    const [prevInitialSql, setPrevInitialSql] = useState(initialSql);
    const [pendingScrollIdx, setPendingScrollIdx] = useState(null);
    const tableRefs = useRef([]);
    const lastEmittedSqlRef = useRef(initialSql);

    if (prevInitialSql !== initialSql) {
        setPrevInitialSql(initialSql);
        if (initialSql !== lastEmittedSqlRef.current) {
            lastEmittedSqlRef.current = initialSql;
            const parsed = parseTablesFromSql(initialSql);
            if (parsed && parsed.length > 0) {
                setTables(parsed);
            }
        }
    }

    const syncTablesToSchemas = (nextTables, shouldSwitchToCode = false) => {
        const schemasMap = {};
        supportedDialects.forEach((d) => {
            schemasMap[d] = generateTableSql(nextTables, d);
        });
        const firstDialect = supportedDialects[0] || "MYSQL";
        lastEmittedSqlRef.current = schemasMap[firstDialect] || "";
        onApplySchemas?.(schemasMap, shouldSwitchToCode);
    };

    useEffect(() => {
        if (syncSignal > 0) {
            const parsed = parseTablesFromSql(initialSql);
            if (parsed && parsed.length > 0) {
                setTables(parsed);
                syncTablesToSchemas(parsed, false);
            } else {
                syncTablesToSchemas(tables, false);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [syncSignal]);

    useEffect(() => {
        if (pendingScrollIdx !== null && tableRefs.current[pendingScrollIdx]) {
            tableRefs.current[pendingScrollIdx].scrollIntoView({behavior: "smooth", block: "start"});
            setPendingScrollIdx(null);
        }
    }, [pendingScrollIdx, tables.length]);

    const handleAddTable = () => {
        const nextIndex = tables.length;
        const next = [
            ...tables,
            {
                name: `Table${tables.length + 1}`,
                columns: [
                    {name: "id", type: "INT", isPrimaryKey: true, isNotNull: false, isAutoIncrement: false},
                    {name: "title", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
                ]
            }
        ];
        setTables(next);
        syncTablesToSchemas(next, false);
        setPendingScrollIdx(nextIndex);
    };

    const handleRemoveTable = (tIdx) => {
        const next = tables.filter((_, idx) => idx !== tIdx);
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleUpdateTableName = (tIdx, name) => {
        const next = tables.map((t, idx) => (idx === tIdx ? {...t, name} : t));
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleAddColumn = (tIdx) => {
        const next = tables.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {
                ...t,
                columns: [
                    ...t.columns,
                    {name: `col${t.columns.length + 1}`, type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
                ]
            };
        });
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleRemoveColumn = (tIdx, cIdx) => {
        const next = tables.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {...t, columns: t.columns.filter((_, colIdx) => colIdx !== cIdx)};
        });
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleUpdateColumn = (tIdx, cIdx, field, val) => {
        const next = tables.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {
                ...t,
                columns: t.columns.map((c, colIdx) => (colIdx === cIdx ? {...c, [field]: val} : c))
            };
        });
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    return (
        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
            <Box
                sx={{
                    px: 2,
                    py: 1.5,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700, lineHeight: 1.3}}>
                        Thiết kế cấu trúc bảng trực quan
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Nhập tên bảng và danh sách các cột. Hệ thống sẽ tự động chuyển thành mã SQL chuẩn cho từng phương ngữ.
                    </Typography>
                </Box>
                <Box sx={{display: "flex", gap: 1, flexWrap: "wrap"}}>
                    <Button size="small" variant="outlined" color="inherit" onClick={handleAddTable} startIcon={<Add />} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, borderColor: "divider", color: "text.primary"}}>
                        Thêm bảng
                    </Button>
                </Box>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2}}>
                {tables.map((table, tIdx) => (
                    <Box
                        key={tIdx}
                        ref={(el) => {
                            tableRefs.current[tIdx] = el;
                        }}
                    >
                        <TableSchemaCard
                            table={table}
                            tIdx={tIdx}
                            tablesCount={tables.length}
                            onUpdateTableName={handleUpdateTableName}
                            onRemoveTable={handleRemoveTable}
                            onAddColumn={handleAddColumn}
                            onRemoveColumn={handleRemoveColumn}
                            onUpdateColumn={handleUpdateColumn}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
};