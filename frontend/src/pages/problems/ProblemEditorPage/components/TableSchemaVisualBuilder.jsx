import {useState} from "react";
import {Box, Button, Card, Typography} from "@mui/material";
import {Add, SyncOutlined} from "@mui/icons-material";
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
    onApplySchemas
}) => {
    const [tables, setTables] = useState(() => {
        const parsed = parseTablesFromSql(initialSql);
        return parsed && parsed.length > 0 ? parsed : DEFAULT_INITIAL_TABLES;
    });
    const [prevInitialSql, setPrevInitialSql] = useState(initialSql);

    if (prevInitialSql !== initialSql) {
        setPrevInitialSql(initialSql);
        const parsed = parseTablesFromSql(initialSql);
        if (parsed && parsed.length > 0) {
            setTables(parsed);
        }
    }

    const handleSyncFromSql = () => {
        const parsed = parseTablesFromSql(initialSql);
        if (parsed && parsed.length > 0) {
            setTables(parsed);
        }
    };

    const handleAddTable = () => {
        setTables((prev) => [
            ...prev,
            {
                name: `Table${prev.length + 1}`,
                columns: [
                    {name: "id", type: "INT", isPrimaryKey: true, isNotNull: false, isAutoIncrement: false},
                    {name: "title", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
                ]
            }
        ]);
    };

    const handleRemoveTable = (tIdx) => {
        setTables((prev) => prev.filter((_, idx) => idx !== tIdx));
    };

    const handleUpdateTableName = (tIdx, name) => {
        setTables((prev) => prev.map((t, idx) => (idx === tIdx ? {...t, name} : t)));
    };

    const handleAddColumn = (tIdx) => {
        setTables((prev) => prev.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {
                ...t,
                columns: [
                    ...t.columns,
                    {name: `col${t.columns.length + 1}`, type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
                ]
            };
        }));
    };

    const handleRemoveColumn = (tIdx, cIdx) => {
        setTables((prev) => prev.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {...t, columns: t.columns.filter((_, colIdx) => colIdx !== cIdx)};
        }));
    };

    const handleUpdateColumn = (tIdx, cIdx, field, val) => {
        setTables((prev) => prev.map((t, idx) => {
            if (idx !== tIdx) return t;
            return {
                ...t,
                columns: t.columns.map((c, colIdx) => (colIdx === cIdx ? {...c, [field]: val} : c))
            };
        }));
    };

    const handleGenerate = () => {
        const schemasMap = {};
        supportedDialects.forEach((d) => {
            schemasMap[d] = generateTableSql(tables, d);
        });
        onApplySchemas?.(schemasMap);
    };

    return (
        <Card elevation={0} sx={{p: 2.5, borderRadius: 2, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper", display: "flex", flexDirection: "column", gap: 2.5, flexShrink: 0}}>
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Thiết kế cấu trúc bảng trực quan
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Nhập tên bảng và danh sách các cột. Hệ thống sẽ tự động chuyển thành mã SQL chuẩn cho từng phương ngữ.
                    </Typography>
                </Box>
                <Box sx={{display: "flex", gap: 1, flexWrap: "wrap"}}>
                    {initialSql && (
                        <Button size="small" variant="outlined" color="inherit" onClick={handleSyncFromSql} startIcon={<SyncOutlined />} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, borderColor: "divider", color: "text.primary"}}>
                            Đồng bộ từ mã SQL
                        </Button>
                    )}
                    <Button size="small" variant="outlined" color="inherit" onClick={handleAddTable} startIcon={<Add />} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, borderColor: "divider", color: "text.primary"}}>
                        Thêm bảng
                    </Button>
                    <Button size="small" variant="contained" color="primary" onClick={handleGenerate} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, boxShadow: "none"}}>
                        Tự động sinh mã SQL
                    </Button>
                </Box>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                {tables.map((table, tIdx) => (
                    <TableSchemaCard
                        key={tIdx}
                        table={table}
                        tIdx={tIdx}
                        tablesCount={tables.length}
                        onUpdateTableName={handleUpdateTableName}
                        onRemoveTable={handleRemoveTable}
                        onAddColumn={handleAddColumn}
                        onRemoveColumn={handleRemoveColumn}
                        onUpdateColumn={handleUpdateColumn}
                    />
                ))}
            </Box>
        </Card>
    );
};
