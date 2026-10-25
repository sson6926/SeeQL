import {useState} from "react";
import {Box, Button, Card, Checkbox, FormControlLabel, IconButton, MenuItem, Select, TextField, Typography} from "@mui/material";
import {Add, DeleteOutlined, SyncOutlined} from "@mui/icons-material";
import {generateTableSql, parseTablesFromSql, SQL_DATA_TYPES} from "@utils/problem/sqlGeneratorHelpers.js";

const DEFAULT_INITIAL_TABLES = [
    {
        name: "Person",
        columns: [
            {name: "personId", type: "INT", isPrimaryKey: true, isNotNull: false, isAutoIncrement: false},
            {name: "firstName", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false},
            {name: "lastName", type: "VARCHAR(255)", isPrimaryKey: false, isNotNull: false, isAutoIncrement: false}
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
        <Card elevation={0} sx={{p: 2.5, borderRadius: 2, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper", display: "flex", flexDirection: "column", gap: 2.5}}>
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
                        <Button size="small" variant="outlined" onClick={handleSyncFromSql} startIcon={<SyncOutlined />} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600}}>
                            Đồng bộ từ mã SQL
                        </Button>
                    )}
                    <Button size="small" variant="outlined" onClick={handleAddTable} startIcon={<Add />} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600}}>
                        Thêm bảng
                    </Button>
                    <Button size="small" variant="contained" color="primary" onClick={handleGenerate} sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, boxShadow: "none"}}>
                        Tự động sinh mã SQL
                    </Button>
                </Box>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                {tables.map((table, tIdx) => (
                    <Card key={tIdx} elevation={0} sx={{p: 2, borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "action.hover"}}>
                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, gap: 1.5}}>
                            <TextField
                                size="small"
                                label="Tên bảng"
                                value={table.name}
                                onChange={(e) => handleUpdateTableName(tIdx, e.target.value)}
                                sx={{maxWidth: 260, backgroundColor: "background.paper"}}
                            />
                            {tables.length > 1 && (
                                <IconButton size="small" color="error" onClick={() => handleRemoveTable(tIdx)} title="Xóa bảng">
                                    <DeleteOutlined fontSize="small" />
                                </IconButton>
                            )}
                        </Box>

                        <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
                            {table.columns.map((col, cIdx) => (
                                <Box key={cIdx} sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", p: 1, borderRadius: 1, backgroundColor: "background.paper", border: "1px solid", borderColor: "divider"}}>
                                    <TextField
                                        size="small"
                                        placeholder="Tên cột"
                                        value={col.name}
                                        onChange={(e) => handleUpdateColumn(tIdx, cIdx, "name", e.target.value)}
                                        sx={{width: 160}}
                                    />
                                    <Select
                                        size="small"
                                        value={col.type}
                                        onChange={(e) => handleUpdateColumn(tIdx, cIdx, "type", e.target.value)}
                                        sx={{width: 170}}
                                    >
                                        {SQL_DATA_TYPES.map((dt) => (
                                            <MenuItem key={dt.value} value={dt.value}>{dt.value}</MenuItem>
                                        ))}
                                    </Select>
                                    <FormControlLabel
                                        control={<Checkbox size="small" checked={Boolean(col.isPrimaryKey)} onChange={(e) => handleUpdateColumn(tIdx, cIdx, "isPrimaryKey", e.target.checked)} />}
                                        label={<Typography variant="caption" sx={{fontWeight: 600}}>Khóa chính</Typography>}
                                    />
                                    <FormControlLabel
                                        control={<Checkbox size="small" checked={Boolean(col.isAutoIncrement)} onChange={(e) => handleUpdateColumn(tIdx, cIdx, "isAutoIncrement", e.target.checked)} />}
                                        label={<Typography variant="caption">Tự tăng</Typography>}
                                    />
                                    <FormControlLabel
                                        control={<Checkbox size="small" checked={Boolean(col.isNotNull)} onChange={(e) => handleUpdateColumn(tIdx, cIdx, "isNotNull", e.target.checked)} />}
                                        label={<Typography variant="caption">Bắt buộc</Typography>}
                                    />
                                    {table.columns.length > 1 && (
                                        <IconButton size="small" color="default" onClick={() => handleRemoveColumn(tIdx, cIdx)}>
                                            <DeleteOutlined fontSize="small" />
                                        </IconButton>
                                    )}
                                </Box>
                            ))}
                            <Button size="small" variant="text" startIcon={<Add />} onClick={() => handleAddColumn(tIdx)} sx={{alignSelf: "flex-start", mt: 1, textTransform: "none", fontWeight: 600}}>
                                Thêm cột
                            </Button>
                        </Box>
                    </Card>
                ))}
            </Box>
        </Card>
    );
};
