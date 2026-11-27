import {useEffect, useMemo, useRef, useState} from "react";
import {
    Box,
    Button,
    Card,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {Add, DeleteOutlined} from "@mui/icons-material";
import {generateInsertSqlFromTableRows, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {parseSqlInsertToTables} from "@utils/problem/sqlInsertParser.js";

const buildRowsByTableFromSql = (schemaTables = [], insertSql = "") => {
    const parsedInsertTables = parseSqlInsertToTables(insertSql);
    const insertMap = new Map(
        parsedInsertTables.map((t) => [t.tableName.toLowerCase(), t])
    );

    const nextMap = {};
    schemaTables.forEach((schemaTable) => {
        const key = schemaTable.name;
        const matched = insertMap.get(key.toLowerCase());
        if (matched && Array.isArray(matched.rows) && matched.rows.length > 0) {
            nextMap[key] = matched.rows.map((rowArr) => {
                const rowObj = {};
                schemaTable.columns.forEach((col, colIdx) => {
                    const matchedColIdx = matched.columns.findIndex(
                        (c) => c.toLowerCase() === col.name.toLowerCase()
                    );
                    const targetIdx = matchedColIdx !== -1 ? matchedColIdx : colIdx;
                    const rawVal = rowArr[targetIdx];
                    rowObj[col.name] = rawVal !== undefined && rawVal !== "NULL" ? rawVal : "";
                });
                return rowObj;
            });
        } else {
            const emptyRow = {};
            schemaTable.columns.forEach((col) => {
                emptyRow[col.name] = "";
            });
            nextMap[key] = [emptyRow];
        }
    });
    return nextMap;
};

export const TestCaseTableDataBuilder = ({
    schemaSql = "",
    initialInsertSql = "",
    dialect = "MYSQL",
    syncSignal = 0,
    metaControls,
    deleteButton,
    onApplySql
}) => {
    const schemaTables = useMemo(() => parseTablesFromSql(schemaSql), [schemaSql]);

    const [rowsByTable, setRowsByTable] = useState(() =>
        buildRowsByTableFromSql(schemaTables, initialInsertSql)
    );
    const [pendingFocusInfo, setPendingFocusInfo] = useState(null);
    const rowRefs = useRef({});
    const cellInputRefs = useRef({});
    const lastEmittedSqlRef = useRef(initialInsertSql);

    useEffect(() => {
        if (initialInsertSql !== lastEmittedSqlRef.current) {
            lastEmittedSqlRef.current = initialInsertSql;
            setRowsByTable(buildRowsByTableFromSql(schemaTables, initialInsertSql));
        }
    }, [schemaTables, initialInsertSql]);

    useEffect(() => {
        if (syncSignal > 0) {
            setRowsByTable(buildRowsByTableFromSql(schemaTables, initialInsertSql));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [syncSignal]);

    useEffect(() => {
        if (pendingFocusInfo) {
            const {tableName, rowIdx, colIdx = 0} = pendingFocusInfo;
            const rowEl = rowRefs.current[`${tableName}_${rowIdx}`];
            if (rowEl) {
                rowEl.scrollIntoView({behavior: "smooth", block: "nearest"});
            }
            const inputEl = cellInputRefs.current[`${tableName}_${rowIdx}_${colIdx}`];
            if (inputEl) {
                inputEl.focus();
            }
            setPendingFocusInfo(null);
        }
    }, [pendingFocusInfo, rowsByTable]);

    const syncRowsToSql = (nextRowsByTable, shouldSwitchToCode = false) => {
        const tablesWithRows = schemaTables.map((table) => ({
            ...table,
            rows: nextRowsByTable[table.name] || []
        }));
        const generated = generateInsertSqlFromTableRows(tablesWithRows, dialect);
        lastEmittedSqlRef.current = generated;
        onApplySql?.(generated, shouldSwitchToCode);
        return generated;
    };

    const handleAddRow = (tableName, columns) => {
        const emptyRow = {};
        columns.forEach((col) => {
            emptyRow[col.name] = "";
        });
        const currentRows = rowsByTable[tableName] || [];
        const nextRowIdx = currentRows.length;
        setRowsByTable((prev) => ({
            ...prev,
            [tableName]: [...(prev[tableName] || []), emptyRow]
        }));
        setPendingFocusInfo({tableName, rowIdx: nextRowIdx, colIdx: 0});
    };

    const handleRemoveRow = (tableName, rowIdx, focusColIdx = 0) => {
        const currentRows = rowsByTable[tableName] || [];
        if (currentRows.length <= 1) return;

        const targetRowIdx = Math.max(0, Math.min(rowIdx - 1, currentRows.length - 2));
        const nextState = {
            ...rowsByTable,
            [tableName]: currentRows.filter((_, idx) => idx !== rowIdx)
        };
        setRowsByTable(nextState);
        syncRowsToSql(nextState, false);
        setPendingFocusInfo({tableName, rowIdx: targetRowIdx, colIdx: focusColIdx});
    };

    const handleCellKeyDown = (e, table, rowIdx, colIdx, totalRows) => {
        const currentRows = rowsByTable[table.name] || [];
        const currentRow = currentRows[rowIdx] || {};
        const currentVal = String(currentRow[table.columns[colIdx]?.name] ?? "");

        if ((e.ctrlKey || e.metaKey) && (e.key === "Backspace" || e.key === "Delete")) {
            if (totalRows > 1) {
                e.preventDefault();
                handleRemoveRow(table.name, rowIdx, colIdx);
            }
            return;
        }

        if (e.key === "Backspace" && currentVal === "" && colIdx === 0 && totalRows > 1) {
            const isRowEmpty = table.columns.every((col) => String(currentRow[col.name] ?? "").trim() === "");
            if (isRowEmpty) {
                e.preventDefault();
                const prevRowLastColIdx = table.columns.length - 1;
                handleRemoveRow(table.name, rowIdx, rowIdx > 0 ? prevRowLastColIdx : 0);
                return;
            }
        }

        if (e.key === "Backspace" && currentVal === "" && colIdx > 0) {
            e.preventDefault();
            const prevColInput = cellInputRefs.current[`${table.name}_${rowIdx}_${colIdx - 1}`];
            if (prevColInput) {
                prevColInput.focus();
            }
            return;
        }

        if (e.key === "ArrowUp" && rowIdx > 0) {
            e.preventDefault();
            const upInput = cellInputRefs.current[`${table.name}_${rowIdx - 1}_${colIdx}`];
            if (upInput) {
                upInput.focus();
            }
            return;
        }

        if (e.key === "ArrowDown" && rowIdx < totalRows - 1) {
            e.preventDefault();
            const downInput = cellInputRefs.current[`${table.name}_${rowIdx + 1}_${colIdx}`];
            if (downInput) {
                downInput.focus();
            }
            return;
        }

        if (e.key === "Enter") {
            e.preventDefault();
            const isLastRow = rowIdx === totalRows - 1;
            if (isLastRow) {
                handleAddRow(table.name, table.columns);
            } else {
                const nextRowSameCol = cellInputRefs.current[`${table.name}_${rowIdx + 1}_${colIdx}`];
                if (nextRowSameCol) {
                    nextRowSameCol.focus();
                }
            }
        }
    };

    const handleCellChange = (tableName, rowIdx, colName, value) => {
        const currentRows = rowsByTable[tableName] || [];
        const nextState = {
            ...rowsByTable,
            [tableName]: currentRows.map((row, idx) =>
                idx === rowIdx ? {...row, [colName]: value} : row
            )
        };
        setRowsByTable(nextState);
        syncRowsToSql(nextState, false);
    };

    return (
        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
            <Box
                sx={{
                    px: 2,
                    py: 1.25,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                {metaControls}
                {deleteButton}
            </Box>

            {schemaTables.length === 0 ? (
                <Box sx={{flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", p: 4, textAlign: "center", gap: 1}}>
                    <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                        Chưa có cấu trúc bảng ở Bước 2 (Cấu trúc & Lời giải)
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary", maxWidth: 460}}>
                        Hãy định nghĩa câu lệnh CREATE TABLE hoặc thiết kế bảng trực quan ở Bước 2 trước. Hệ thống sẽ tự động lấy danh sách bảng và cột tại đó để bạn nhập dữ liệu kiểm thử.
                    </Typography>
                </Box>
            ) : (
                <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2}}>
                    {schemaTables.map((table) => {
                        const rows = rowsByTable[table.name] || [];
                        return (
                            <Card
                                key={table.name}
                                elevation={0}
                                sx={{
                                    p: 2,
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "background.paper",
                                    flexShrink: 0
                                }}
                            >
                                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5, gap: 1}}>
                                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                        <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                            Bảng: {table.name}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            ({table.columns.length} cột • {rows.length} dòng)
                                        </Typography>
                                    </Box>
                                </Box>

                                <TableContainer sx={{border: "1px solid", borderColor: "divider", borderRadius: 1}}>
                                    <Table size="small">
                                        <TableHead>
                                            <TableRow sx={{backgroundColor: "action.hover"}}>
                                                {table.columns.map((col) => (
                                                    <TableCell key={col.name} sx={{fontWeight: 700, py: 1, whiteSpace: "nowrap"}}>
                                                        {col.name}
                                                        <Typography component="span" variant="caption" sx={{ml: 0.75, color: "text.secondary", fontWeight: 500}}>
                                                            ({col.type})
                                                        </Typography>
                                                    </TableCell>
                                                ))}
                                                <TableCell align="center" sx={{width: 56, py: 1}} />
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {rows.map((row, rIdx) => (
                                                <TableRow
                                                    key={rIdx}
                                                    ref={(el) => {
                                                        rowRefs.current[`${table.name}_${rIdx}`] = el;
                                                    }}
                                                >
                                                    {table.columns.map((col, colIdx) => (
                                                        <TableCell key={col.name} sx={{p: 0.75}}>
                                                            <TextField
                                                                size="small"
                                                                fullWidth
                                                                placeholder="NULL"
                                                                value={row[col.name] ?? ""}
                                                                inputRef={(el) => {
                                                                    cellInputRefs.current[`${table.name}_${rIdx}_${colIdx}`] = el;
                                                                }}
                                                                onChange={(e) => handleCellChange(table.name, rIdx, col.name, e.target.value)}
                                                                onKeyDown={(e) => handleCellKeyDown(e, table, rIdx, colIdx, rows.length)}
                                                                sx={{"& .MuiInputBase-input": {py: 0.65, px: 1, fontSize: "0.8125rem"}}}
                                                            />
                                                        </TableCell>
                                                    ))}
                                                    <TableCell align="center" sx={{p: 0.5}}>
                                                        {rows.length > 1 && (
                                                            <IconButton
                                                                size="small"
                                                                color="error"
                                                                onClick={() => handleRemoveRow(table.name, rIdx)}
                                                                title="Xóa dòng"
                                                                sx={{
                                                                    "&.Mui-focusVisible": {
                                                                        outline: "2px solid",
                                                                        outlineColor: "error.main",
                                                                        backgroundColor: "action.selected"
                                                                    }
                                                                }}
                                                            >
                                                                <DeleteOutlined fontSize="small" />
                                                            </IconButton>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>

                                <Button
                                    size="small"
                                    variant="text"
                                    startIcon={<Add />}
                                    onClick={() => handleAddRow(table.name, table.columns)}
                                    sx={{alignSelf: "flex-start", mt: 1, textTransform: "none", fontWeight: 600}}
                                >
                                    Thêm dòng
                                </Button>
                            </Card>
                        );
                    })}
                </Box>
            )}
        </Box>
    );
};