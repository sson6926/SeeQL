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

export const TestCaseTableCard = ({
    table,
    rows = [],
    rowRefs,
    cellInputRefs,
    onCellChange,
    onCellKeyDown,
    onAddRow,
    onRemoveRow
}) => {
    return (
        <Card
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
            <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 1.5}}>
                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                    Bảng: {table.name}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    ({table.columns.length} cột • {rows.length} dòng)
                </Typography>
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
                                            onChange={(e) => onCellChange(table.name, rIdx, col.name, e.target.value)}
                                            onKeyDown={(e) => onCellKeyDown(e, table, rIdx, colIdx, rows.length)}
                                            sx={{"& .MuiInputBase-input": {py: 0.65, px: 1, fontSize: "0.8125rem"}}}
                                        />
                                    </TableCell>
                                ))}
                                <TableCell align="center" sx={{p: 0.5}}>
                                    {rows.length > 1 && (
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => onRemoveRow(table.name, rIdx)}
                                            title="Xóa dòng (Ctrl + Backspace)"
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
                onClick={() => onAddRow(table.name, table.columns)}
                sx={{alignSelf: "flex-start", mt: 1, textTransform: "none", fontWeight: 600}}
            >
                Thêm dòng
            </Button>
        </Card>
    );
};
