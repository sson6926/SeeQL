import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

export const SqlResultTable = ({
    columns = [],
    rows = [],
    emptyMessage = "Không có dòng dữ liệu nào.",
    showRowIndex = false,
    stickyHeader = true,
    sx
}) => {
    if (!columns.length) {
        return (
            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic", py: 1}}>
                {emptyMessage}
            </Typography>
        );
    }

    const totalCols = columns.length + (showRowIndex ? 1 : 0);

    return (
        <Box
            sx={{
                width: "100%",
                overflow: "hidden",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                ...sx
            }}
        >
            <TableContainer sx={{overflowX: "auto", maxHeight: "100%"}}>
                <Table size="small" stickyHeader={stickyHeader} sx={{minWidth: Math.max(columns.length * 110, 320)}}>
                    <TableHead>
                        <TableRow>
                            {showRowIndex && (
                                <TableCell
                                    align="center"
                                    sx={{
                                        width: 48,
                                        fontWeight: 700,
                                        fontSize: "0.75rem",
                                        py: 1,
                                        color: "text.secondary",
                                        backgroundColor: "background.default",
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        fontFamily: '"JetBrains Mono", monospace'
                                    }}
                                >
                                    #
                                </TableCell>
                            )}
                            {columns.map((col, colIdx) => (
                                <TableCell
                                    key={`${col}-${colIdx}`}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: "0.8125rem",
                                        py: 1,
                                        backgroundColor: "background.default",
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        fontFamily: '"JetBrains Mono", monospace',
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    {col}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={totalCols} align="center" sx={{py: 2, color: "text.secondary"}}>
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        ) : (
                            rows.map((row, rowIdx) => (
                                <TableRow key={rowIdx} hover>
                                    {showRowIndex && (
                                        <TableCell
                                            align="center"
                                            sx={{
                                                fontSize: "0.75rem",
                                                py: 0.75,
                                                color: "text.secondary",
                                                fontFamily: '"JetBrains Mono", monospace',
                                                fontVariantNumeric: "tabular-nums"
                                            }}
                                        >
                                            {rowIdx + 1}
                                        </TableCell>
                                    )}
                                    {columns.map((_, colIdx) => {
                                        const value = row[colIdx];
                                        const isNull = value === null || value === undefined;
                                        return (
                                            <TableCell
                                                key={colIdx}
                                                sx={{
                                                    fontSize: "0.8125rem",
                                                    py: 0.75,
                                                    fontFamily: '"JetBrains Mono", monospace',
                                                    whiteSpace: "nowrap"
                                                }}
                                            >
                                                {isNull ? (
                                                    <Box
                                                        component="em"
                                                        sx={{color: "text.secondary", fontStyle: "italic"}}
                                                    >
                                                        NULL
                                                    </Box>
                                                ) : (
                                                    String(value)
                                                )}
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};
