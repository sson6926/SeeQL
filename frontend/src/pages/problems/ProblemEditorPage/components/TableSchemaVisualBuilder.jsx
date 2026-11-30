import {useCallback, useEffect, useRef, useState} from "react";
import {Box, Typography} from "@mui/material";
import {Add} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {useUndoHistory} from "@hooks/useUndoHistory.js";
import {generateTableSql, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {TableSchemaCard} from "./TableSchemaCard.jsx";

const isIntegerType = (type) => type === "INT" || type === "BIGINT";

export const TableSchemaVisualBuilder = ({
    initialSql = "",
    supportedDialects = ["MYSQL"],
    syncSignal = 0,
    onApplySchemas
}) => {
    const [tables, setTables] = useState(() => parseTablesFromSql(initialSql));
    const pendingFocusRef = useRef(null);
    const focusedTableIdxRef = useRef(0);
    const tableRefs = useRef([]);
    const tableNameInputRefs = useRef([]);
    const columnNameInputRefs = useRef({});
    const lastEmittedSqlRef = useRef(initialSql);
    const {pushSnapshot, clearCanUndo, undo, redo} = useUndoHistory();

    useEffect(() => {
        if (initialSql !== lastEmittedSqlRef.current) {
            lastEmittedSqlRef.current = initialSql;
            setTables(parseTablesFromSql(initialSql));
        }
    }, [initialSql]);

    const syncTablesToSchemas = useCallback((nextTables, shouldSwitchToCode = false) => {
        const schemasMap = {};
        supportedDialects.forEach((d) => {
            schemasMap[d] = generateTableSql(nextTables, d);
        });
        const firstDialect = supportedDialects[0] || "MYSQL";
        lastEmittedSqlRef.current = schemasMap[firstDialect] || "";
        onApplySchemas?.(schemasMap, shouldSwitchToCode);
    }, [onApplySchemas, supportedDialects]);

    useEffect(() => {
        if (syncSignal > 0) {
            const parsed = parseTablesFromSql(initialSql);
            if (parsed && parsed.length > 0) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setTables(parsed);
                syncTablesToSchemas(parsed, false);
            } else {
                syncTablesToSchemas(tables, false);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [syncSignal]);

    useEffect(() => {
        const pendingFocus = pendingFocusRef.current;
        if (!pendingFocus) return;
        pendingFocusRef.current = null;
        if (pendingFocus.type === "table") {
            const tableEl = tableRefs.current[pendingFocus.tIdx];
            tableEl?.scrollIntoView({behavior: "smooth", block: "nearest"});
            const inputEl = tableNameInputRefs.current[pendingFocus.tIdx];
            if (inputEl) {
                inputEl.focus();
                inputEl.select();
            }
        } else if (pendingFocus.type === "column") {
            const inputEl = columnNameInputRefs.current[`${pendingFocus.tIdx}_${pendingFocus.cIdx}`];
            if (inputEl) {
                inputEl.scrollIntoView({behavior: "smooth", block: "nearest"});
                inputEl.focus();
                inputEl.select();
            }
        }
    }, [tables]);

    const handleAddTable = useCallback(() => {
        const nextIndex = tables.length;
        const next = [
            ...tables,
            {
                name: `Table${tables.length + 1}`,
                columns: [
                    {name: "id", type: "INT", isPrimaryKey: true, isNotNull: true, isAutoIncrement: false},
                    {name: "title", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
                ]
            }
        ];
        pendingFocusRef.current = {type: "table", tIdx: nextIndex};
        setTables(next);
        syncTablesToSchemas(next, false);
    }, [syncTablesToSchemas, tables]);

    const handleRemoveTable = useCallback((tIdx) => {
        pushSnapshot({
            tables,
            focus: {type: "table", tIdx}
        });
        const next = tables.filter((_, idx) => idx !== tIdx);
        if (next.length > 0) {
            const targetIdx = Math.max(0, Math.min(tIdx - 1, next.length - 1));
            pendingFocusRef.current = {type: "table", tIdx: targetIdx};
        } else {
            pendingFocusRef.current = null;
        }
        setTables(next);
        syncTablesToSchemas(next, false);
    }, [pushSnapshot, syncTablesToSchemas, tables]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key.toLowerCase();

            if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && key === "z") {
                const previous = undo({
                    tables,
                    focus: {type: "table", tIdx: Math.min(focusedTableIdxRef.current, Math.max(0, tables.length - 1))}
                });
                if (previous) {
                    e.preventDefault();
                    pendingFocusRef.current = previous.focus;
                    setTables(previous.tables);
                    syncTablesToSchemas(previous.tables, false);
                }
                return;
            }

            if ((e.ctrlKey || e.metaKey) && !e.altKey && (key === "y" || (e.shiftKey && key === "z"))) {
                const next = redo({
                    tables,
                    focus: {type: "table", tIdx: Math.min(focusedTableIdxRef.current, Math.max(0, tables.length - 1))}
                });
                if (next) {
                    e.preventDefault();
                    pendingFocusRef.current = next.focus;
                    setTables(next.tables);
                    syncTablesToSchemas(next.tables, false);
                }
                return;
            }

            if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (key === "n") {
                e.preventDefault();
                handleAddTable();
            } else if ((e.key === "Delete" || e.key === "Backspace") && tables.length > 0) {
                const targetIdx = tables.length === 1
                    ? 0
                    : Math.min(Math.max(0, focusedTableIdxRef.current), tables.length - 1);
                e.preventDefault();
                handleRemoveTable(targetIdx);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleAddTable, handleRemoveTable, redo, syncTablesToSchemas, tables, undo]);

    const handleUpdateTableName = (tIdx, name) => {
        clearCanUndo();
        const next = tables.map((t, idx) => (idx === tIdx ? {...t, name} : t));
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleAddColumn = (tIdx) => {
        const nextColIdx = tables[tIdx]?.columns?.length || 0;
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
        pendingFocusRef.current = {type: "column", tIdx, cIdx: nextColIdx};
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleRemoveColumn = (tIdx, cIdx) => {
        const totalCols = tables[tIdx]?.columns?.length || 0;
        if (totalCols <= 1) return;
        pushSnapshot({
            tables,
            focus: {type: "column", tIdx, cIdx}
        });
        const targetColIdx = Math.max(0, Math.min(cIdx - 1, totalCols - 2));
        const next = tables.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {...t, columns: t.columns.filter((_, colIdx) => colIdx !== cIdx)};
        });
        pendingFocusRef.current = {type: "column", tIdx, cIdx: targetColIdx};
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    const handleColumnKeyDown = (e, tIdx, cIdx, isNameInput = false) => {
        const cols = tables[tIdx]?.columns || [];
        const totalCols = cols.length;

        if ((e.ctrlKey || e.metaKey) && (e.key === "Backspace" || e.key === "Delete")) {
            if (totalCols > 1) {
                e.preventDefault();
                handleRemoveColumn(tIdx, cIdx);
            }
            return;
        }

        if (!isNameInput) return;

        const currentName = String(cols[cIdx]?.name ?? "");
        if (e.key === "Backspace" && currentName === "" && totalCols > 1) {
            e.preventDefault();
            handleRemoveColumn(tIdx, cIdx);
            return;
        }

        if (e.key === "ArrowUp" && cIdx > 0) {
            e.preventDefault();
            columnNameInputRefs.current[`${tIdx}_${cIdx - 1}`]?.focus();
            return;
        }

        if (e.key === "ArrowDown" && cIdx < totalCols - 1) {
            e.preventDefault();
            columnNameInputRefs.current[`${tIdx}_${cIdx + 1}`]?.focus();
            return;
        }

        if (e.key === "Enter") {
            e.preventDefault();
            if (cIdx === totalCols - 1) {
                handleAddColumn(tIdx);
            } else {
                columnNameInputRefs.current[`${tIdx}_${cIdx + 1}`]?.focus();
            }
        }
    };

    const handleUpdateColumn = (tIdx, cIdx, field, val) => {
        clearCanUndo();
        const next = tables.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {
                ...t,
                columns: t.columns.map((c, colIdx) => {
                    if (colIdx !== cIdx) return c;
                    const updated = {...c, [field]: val};
                    if (field === "isPrimaryKey") {
                        if (val) {
                            updated.isNotNull = true;
                        } else {
                            updated.isAutoIncrement = false;
                        }
                    } else if (field === "type" && !isIntegerType(val)) {
                        updated.isAutoIncrement = false;
                    } else if (field === "isAutoIncrement" && (!updated.isPrimaryKey || !isIntegerType(updated.type))) {
                        updated.isAutoIncrement = false;
                    } else if (field === "isNotNull" && updated.isPrimaryKey) {
                        updated.isNotNull = true;
                    }
                    return updated;
                })
            };
        });
        setTables(next);
        syncTablesToSchemas(next, false);
    };

    return (
        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
            {tables.length === 0 ? (
                <Box sx={{flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1.5, py: 6}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có bảng nào được định nghĩa.
                    </Typography>
                    <TooltipButton
                        title="Tạo bảng đầu tiên (Alt + N)"
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleAddTable}
                        sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, boxShadow: "none"}}
                    >
                        Tạo bảng đầu tiên
                    </TooltipButton>
                </Box>
            ) : (
                <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2}}>
                    {tables.map((table, tIdx) => (
                        <Box
                            key={tIdx}
                            onFocus={() => {
                                focusedTableIdxRef.current = tIdx;
                            }}
                            ref={(el) => {
                                tableRefs.current[tIdx] = el;
                            }}
                        >
                            <TableSchemaCard
                                table={table}
                                tIdx={tIdx}
                                tableNameInputRef={(el) => {
                                    tableNameInputRefs.current[tIdx] = el;
                                }}
                                getColumnNameInputRef={(cIdx) => (el) => {
                                    columnNameInputRefs.current[`${tIdx}_${cIdx}`] = el;
                                }}
                                onUpdateTableName={handleUpdateTableName}
                                onRemoveTable={handleRemoveTable}
                                onAddColumn={handleAddColumn}
                                onRemoveColumn={handleRemoveColumn}
                                onUpdateColumn={handleUpdateColumn}
                                onColumnKeyDown={handleColumnKeyDown}
                            />
                        </Box>
                    ))}
                    <Box sx={{display: "flex", justifyContent: "flex-start", flexShrink: 0}}>
                        <TooltipButton
                            title="Thêm bảng (Alt + N)"
                            size="small"
                            variant="outlined"
                            color="inherit"
                            onClick={handleAddTable}
                            startIcon={<Add />}
                            sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, borderColor: "divider", color: "text.primary"}}
                        >
                            Thêm bảng
                        </TooltipButton>
                    </Box>
                </Box>
            )}
        </Box>
    );
};