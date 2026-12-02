import {
    IconButton, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TableSortLabel, Typography
} from "@mui/material";
import {MoreVert} from "@mui/icons-material";

export const ResponsiveTable = ({
    columns = [],
    data = [],
    keyExtractor = (item, index) => item.id || index,
    orderBy = "",
    order = "asc",
    onRequestSort = () => {},
    emptyMessage = "Không có dữ liệu phù hợp.",
    onActionClick = null,
    hasActions = false,
    actionColumnLabel = "Thao tác",
    actionAriaLabel = "Thao tác",
    tableMinWidth = 700,
    onRowClick = null
}) => {
    return (
        <TableContainer>
            <Table sx={{minWidth: tableMinWidth}}>
                <TableHead sx={{backgroundColor: "action.hover"}}>
                    <TableRow>
                        {columns.map((col) => (
                            <TableCell
                                key={col.id}
                                align={col.align || "left"}
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "0.8125rem",
                                    py: 1.5,
                                    minWidth: col.minWidth,
                                    whiteSpace: col.whiteSpace || "normal",
                                    ...col.headSx
                                }}
                            >
                                {col.sortable !== false ? (
                                    <TableSortLabel
                                        active={orderBy === col.id}
                                        direction={orderBy === col.id ? order : "asc"}
                                        onClick={() => onRequestSort(col.id)}
                                    >
                                        {col.label}
                                    </TableSortLabel>
                                ) : (
                                    col.label
                                )}
                            </TableCell>
                        ))}
                        {hasActions && (
                            <TableCell
                                align="right"
                                sx={{fontWeight: 700, fontSize: "0.8125rem", py: 1.5}}
                            >
                                {actionColumnLabel}
                            </TableCell>
                        )}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.length === 0 ? (
                        <TableRow>
                            <TableCell
                                colSpan={columns.length + (hasActions ? 1 : 0)}
                                align="center"
                                sx={{py: 6}}
                            >
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    {emptyMessage}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ) : (
                        data.map((item, index) => (
                            <TableRow
                                key={keyExtractor(item, index)}
                                hover
                                onClick={(e) => onRowClick && onRowClick(item, e)}
                                sx={{
                                    "&:last-child td, &:last-child th": {border: 0},
                                    ...(onRowClick ? {cursor: "pointer"} : {})
                                }}
                            >
                                {columns.map((col) => (
                                    <TableCell
                                        key={col.id}
                                        align={col.align || "left"}
                                        sx={{
                                            fontSize: "0.875rem",
                                            minWidth: col.minWidth,
                                            whiteSpace: col.whiteSpace || "normal",
                                            ...col.cellSx
                                        }}
                                    >
                                        {col.render ? col.render(item) : item[col.id]}
                                    </TableCell>
                                ))}
                                {hasActions && (
                                    <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                                        <IconButton
                                            size="small"
                                            onClick={(e) => onActionClick && onActionClick(e, item)}
                                            aria-label={actionAriaLabel}
                                            sx={{color: "text.secondary"}}
                                        >
                                            <MoreVert fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
