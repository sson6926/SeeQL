import {
    Box,
    Button,
    Card,
    Checkbox,
    FormControlLabel,
    IconButton,
    MenuItem,
    Select,
    TextField,
    Typography
} from "@mui/material";
import {Add, DeleteOutlined} from "@mui/icons-material";
import {SQL_DATA_TYPES} from "@utils/problem/sqlGeneratorHelpers.js";

export const TableSchemaCard = ({
    table,
    tIdx,
    tableNameInputRef,
    getColumnNameInputRef,
    onUpdateTableName,
    onRemoveTable,
    onAddColumn,
    onRemoveColumn,
    onUpdateColumn,
    onColumnKeyDown
}) => {
    return (
        <Card elevation={0} sx={{p: 2, borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper"}}>
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, gap: 1.5}}>
                <TextField
                    size="small"
                    label="Tên bảng"
                    inputRef={tableNameInputRef}
                    value={table.name}
                    onChange={(e) => onUpdateTableName(tIdx, e.target.value)}
                    sx={{maxWidth: 260}}
                />
                <IconButton size="small" color="error" onClick={() => onRemoveTable(tIdx)} title="Xóa bảng (Alt + Delete)">
                    <DeleteOutlined fontSize="small" />
                </IconButton>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
                {table.columns.map((col, cIdx) => {
                    const isPrimaryKey = Boolean(col.isPrimaryKey);
                    const canAutoIncrement = isPrimaryKey && (col.type === "INT" || col.type === "BIGINT");
                    return (
                        <Box
                            key={cIdx}
                            onKeyDown={(e) => onColumnKeyDown?.(e, tIdx, cIdx, false)}
                            sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", p: 1, borderRadius: 1, backgroundColor: "action.hover", border: "1px solid", borderColor: "divider"}}
                        >
                            <TextField
                                size="small"
                                placeholder="Tên cột"
                                inputRef={getColumnNameInputRef?.(cIdx)}
                                value={col.name}
                                onChange={(e) => onUpdateColumn(tIdx, cIdx, "name", e.target.value)}
                                onKeyDown={(e) => {
                                    e.stopPropagation();
                                    onColumnKeyDown?.(e, tIdx, cIdx, true);
                                }}
                                sx={{width: 160}}
                            />
                            <Select
                                size="small"
                                value={col.type}
                                onChange={(e) => onUpdateColumn(tIdx, cIdx, "type", e.target.value)}
                                sx={{width: 170}}
                            >
                                {SQL_DATA_TYPES.map((dt) => (
                                    <MenuItem key={dt.value} value={dt.value}>{dt.value}</MenuItem>
                                ))}
                            </Select>
                            <FormControlLabel
                                control={<Checkbox size="small" checked={isPrimaryKey} onChange={(e) => onUpdateColumn(tIdx, cIdx, "isPrimaryKey", e.target.checked)} />}
                                label={<Typography variant="caption" sx={{fontWeight: 600}}>Khóa chính</Typography>}
                            />
                            <FormControlLabel
                                disabled={!canAutoIncrement}
                                control={<Checkbox size="small" checked={canAutoIncrement && Boolean(col.isAutoIncrement)} onChange={(e) => onUpdateColumn(tIdx, cIdx, "isAutoIncrement", e.target.checked)} />}
                                label={<Typography variant="caption">Tự tăng</Typography>}
                            />
                            <FormControlLabel
                                disabled={isPrimaryKey}
                                control={<Checkbox size="small" checked={isPrimaryKey || Boolean(col.isNotNull)} onChange={(e) => onUpdateColumn(tIdx, cIdx, "isNotNull", e.target.checked)} />}
                                label={<Typography variant="caption">Bắt buộc</Typography>}
                            />
                            {table.columns.length > 1 && (
                                <IconButton size="small" color="default" title="Xóa cột (Ctrl + Backspace)" onClick={() => onRemoveColumn(tIdx, cIdx)}>
                                    <DeleteOutlined fontSize="small" />
                                </IconButton>
                            )}
                        </Box>
                    );
                })}
                <Button size="small" variant="text" startIcon={<Add />} onClick={() => onAddColumn(tIdx)} sx={{alignSelf: "flex-start", mt: 1, textTransform: "none", fontWeight: 600}}>
                    Thêm cột
                </Button>
            </Box>
        </Card>
    );
};
