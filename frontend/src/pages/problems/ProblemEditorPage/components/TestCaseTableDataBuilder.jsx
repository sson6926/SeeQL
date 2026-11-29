import {useEffect, useMemo, useRef, useState} from "react";
import {Box, Typography} from "@mui/material";
import {useUndoHistory} from "@hooks/useUndoHistory.js";
import {generateInsertSqlFromTableRows, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {buildRowsByTableFromSql} from "../problemSyncHelper.js";
import {TestCaseTableCard} from "./TestCaseTableCard.jsx";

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
    const pendingFocusInfoRef = useRef(null);
    const rowRefs = useRef({});
    const cellInputRefs = useRef({});
    const lastEmittedSqlRef = useRef(initialInsertSql);
    const {pushSnapshot, clearCanUndo, undo, redo} = useUndoHistory();

    useEffect(() => {
        if (initialInsertSql !== lastEmittedSqlRef.current) {
            lastEmittedSqlRef.current = initialInsertSql;
            setRowsByTable(buildRowsByTableFromSql(schemaTables, initialInsertSql));
        }
    }, [schemaTables, initialInsertSql]);

    useEffect(() => {
        if (syncSignal > 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setRowsByTable(buildRowsByTableFromSql(schemaTables, initialInsertSql));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [syncSignal]);

    useEffect(() => {
        const pendingFocusInfo = pendingFocusInfoRef.current;
        if (pendingFocusInfo) {
            pendingFocusInfoRef.current = null;
            const {tableName, rowIdx, colIdx = 0} = pendingFocusInfo;
            const rowEl = rowRefs.current[`${tableName}_${rowIdx}`];
            if (rowEl) {
                rowEl.scrollIntoView({behavior: "smooth", block: "nearest"});
            }
            const inputEl = cellInputRefs.current[`${tableName}_${rowIdx}_${colIdx}`];
            if (inputEl) {
                inputEl.focus();
            }
        }
    }, [rowsByTable]);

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
        pendingFocusInfoRef.current = {tableName, rowIdx: nextRowIdx, colIdx: 0};
    };

    const handleRemoveRow = (tableName, rowIdx, focusColIdx = 0) => {
        const currentRows = rowsByTable[tableName] || [];
        if (currentRows.length <= 1) return;

        pushSnapshot({
            rowsByTable,
            focus: {tableName, rowIdx, colIdx: focusColIdx}
        });

        const targetRowIdx = Math.max(0, Math.min(rowIdx - 1, currentRows.length - 2));
        const nextState = {
            ...rowsByTable,
            [tableName]: currentRows.filter((_, idx) => idx !== rowIdx)
        };
        setRowsByTable(nextState);
        syncRowsToSql(nextState, false);
        pendingFocusInfoRef.current = {tableName, rowIdx: targetRowIdx, colIdx: focusColIdx};
    };

    const handleCellKeyDown = (e, table, rowIdx, colIdx, totalRows) => {
        const currentRows = rowsByTable[table.name] || [];
        const currentRow = currentRows[rowIdx] || {};
        const currentVal = String(currentRow[table.columns[colIdx]?.name] ?? "");
        const keyLower = e.key.toLowerCase();

        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && keyLower === "z") {
            const previous = undo({
                rowsByTable,
                focus: {tableName: table.name, rowIdx, colIdx}
            });
            if (previous) {
                e.preventDefault();
                setRowsByTable(previous.rowsByTable);
                syncRowsToSql(previous.rowsByTable, false);
                pendingFocusInfoRef.current = previous.focus;
            }
            return;
        }

        if ((e.ctrlKey || e.metaKey) && (keyLower === "y" || (e.shiftKey && keyLower === "z"))) {
            const next = redo({
                rowsByTable,
                focus: {tableName: table.name, rowIdx, colIdx}
            });
            if (next) {
                e.preventDefault();
                setRowsByTable(next.rowsByTable);
                syncRowsToSql(next.rowsByTable, false);
                pendingFocusInfoRef.current = next.focus;
            }
            return;
        }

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
        clearCanUndo();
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
                    {schemaTables.map((table) => (
                        <TestCaseTableCard
                            key={table.name}
                            table={table}
                            rows={rowsByTable[table.name] || []}
                            rowRefs={rowRefs}
                            cellInputRefs={cellInputRefs}
                            onCellChange={handleCellChange}
                            onCellKeyDown={handleCellKeyDown}
                            onAddRow={handleAddRow}
                            onRemoveRow={handleRemoveRow}
                        />
                    ))}
                </Box>
            )}
        </Box>
    );
};