import {useState} from "react";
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
    TablePagination,
    TableRow,
    TableSortLabel,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {GridView, MoreVert, ViewList} from "@mui/icons-material";
import {useMobileMode} from "@hooks/useMobileMode.js";

export const ResponsiveDataTable = ({
    columns = [],
    data = [],
    keyExtractor = (item, index) => item.id || index,
    orderBy = "",
    order = "asc",
    onRequestSort = () => {},
    page = 0,
    rowsPerPage = 10,
    rowsPerPageOptions = [5, 10, 25],
    totalCount = 0,
    onPageChange = () => {},
    onRowsPerPageChange = () => {},
    emptyMessage = "Không có dữ liệu phù hợp.",
    renderMobileCard = null,
    onActionClick = null,
    hasActions = false,
    actionColumnLabel = "Thao tác",
    actionAriaLabel = "Thao tác",
    mobileBreakpoint = "md",
    cardBorderRadius = 1,
    tableMinWidth = 700,
    showViewToggle = true,
    defaultViewMode = "table"
}) => {
    const {isMobileMode} = useMobileMode(mobileBreakpoint);
    const [viewMode, setViewMode] = useState(defaultViewMode);

    const isCardView = isMobileMode || viewMode === "card";

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
            {!isMobileMode && showViewToggle && (
                <Box sx={{display: "flex", justifyContent: "flex-end", alignItems: "center"}}>
                    <Box
                        sx={(theme) => ({
                            display: "inline-flex",
                            backgroundColor: theme.palette.mode === "dark" ? "background.default" : "action.hover",
                            p: 0.5,
                            borderRadius: 1.5,
                            gap: 0.5,
                            border: "1px solid",
                            borderColor: "divider"
                        })}
                    >
                        <Button
                            onClick={() => setViewMode("table")}
                            size="small"
                            startIcon={<ViewList sx={{fontSize: 16}} />}
                            sx={(theme) => ({
                                textTransform: "none",
                                borderRadius: 1,
                                fontWeight: 600,
                                fontSize: "0.8125rem",
                                px: 1.5,
                                py: 0.5,
                                backgroundColor: viewMode === "table" ? (theme.palette.mode === "dark" ? alpha(theme.palette.common.white, 0.08) : "background.paper") : "transparent",
                                backgroundImage: "none",
                                color: viewMode === "table" ? "primary.main" : "text.secondary",
                                boxShadow: viewMode === "table" ? (theme.palette.mode === "dark" ? "none" : "0 1px 3px rgba(0,0,0,0.12)") : "none",
                                whiteSpace: "nowrap",
                                "&:hover": {
                                    backgroundColor: viewMode === "table" ? (theme.palette.mode === "dark" ? alpha(theme.palette.common.white, 0.12) : "background.paper") : "action.hover"
                                }
                            })}
                        >
                            Bảng
                        </Button>
                        <Button
                            onClick={() => setViewMode("card")}
                            size="small"
                            startIcon={<GridView sx={{fontSize: 16}} />}
                            sx={(theme) => ({
                                textTransform: "none",
                                borderRadius: 1,
                                fontWeight: 600,
                                fontSize: "0.8125rem",
                                px: 1.5,
                                py: 0.5,
                                backgroundColor: viewMode === "card" ? (theme.palette.mode === "dark" ? alpha(theme.palette.common.white, 0.08) : "background.paper") : "transparent",
                                backgroundImage: "none",
                                color: viewMode === "card" ? "primary.main" : "text.secondary",
                                boxShadow: viewMode === "card" ? (theme.palette.mode === "dark" ? "none" : "0 1px 3px rgba(0,0,0,0.12)") : "none",
                                whiteSpace: "nowrap",
                                "&:hover": {
                                    backgroundColor: viewMode === "card" ? (theme.palette.mode === "dark" ? alpha(theme.palette.common.white, 0.12) : "background.paper") : "action.hover"
                                }
                            })}
                        >
                            Thẻ
                        </Button>
                    </Box>
                </Box>
            )}

            <Card
                elevation={0}
                sx={{
                    borderRadius: cardBorderRadius,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden"
                }}
            >
                {isCardView ? (
                    <Box sx={{p: 2, display: "flex", flexDirection: "column", gap: 1.5}}>
                        {data.length === 0 ? (
                            <Box sx={{py: 4, textAlign: "center"}}>
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    {emptyMessage}
                                </Typography>
                            </Box>
                        ) : (
                            data.map((item, index) => {
                                const itemKey = keyExtractor(item, index);
                                if (renderMobileCard) {
                                    return (
                                        <Box key={itemKey}>
                                            {renderMobileCard(item, index, onActionClick)}
                                        </Box>
                                    );
                                }

                                return (
                                    <Card
                                        key={itemKey}
                                        elevation={0}
                                        sx={{
                                            p: 2,
                                            borderRadius: cardBorderRadius,
                                            border: "1px solid",
                                            borderColor: "divider",
                                            backgroundColor: "background.paper",
                                            position: "relative"
                                        }}
                                    >
                                        {hasActions && onActionClick && (
                                            <IconButton
                                                size="small"
                                                onClick={(e) => onActionClick(e, item)}
                                                aria-label={actionAriaLabel}
                                                sx={{
                                                    position: "absolute",
                                                    top: 8,
                                                    right: 8,
                                                    color: "text.secondary"
                                                }}
                                            >
                                                <MoreVert fontSize="small" />
                                            </IconButton>
                                        )}

                                        <Box sx={{display: "flex", flexDirection: "column", gap: 1, pr: hasActions ? 4 : 0}}>
                                            {columns.map((col) => (
                                                <Box
                                                    key={col.id}
                                                    sx={{
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                        alignItems: "flex-start",
                                                        gap: 1
                                                    }}
                                                >
                                                    <Typography
                                                        variant="caption"
                                                        sx={{fontWeight: 600, color: "text.secondary", minWidth: 80}}
                                                    >
                                                        {col.label}:
                                                    </Typography>
                                                    <Box sx={{textAlign: "right", flexGrow: 1}}>
                                                        {col.render ? col.render(item) : (
                                                            <Typography variant="body2" sx={{color: "text.primary"}}>
                                                                {item[col.id]}
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                </Box>
                                            ))}
                                        </Box>
                                    </Card>
                                );
                            })
                        )}
                    </Box>
                ) : (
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
                                        sx={{"&:last-child td, &:last-child th": {border: 0}}}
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
                                            <TableCell align="right">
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
            )}

            <TablePagination
                rowsPerPageOptions={rowsPerPageOptions}
                component="div"
                count={totalCount}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={onPageChange}
                onRowsPerPageChange={onRowsPerPageChange}
                labelRowsPerPage="Số hàng mỗi trang:"
                labelDisplayedRows={({from, to, count}) => `${from}–${to} trên ${count !== -1 ? count : `hơn ${to}`}`}
                sx={{
                    borderTop: "1px solid",
                    borderColor: "divider",
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                        fontSize: "0.8125rem",
                        color: "text.secondary"
                    }
                }}
            />
        </Card>
        </Box>
    );
};
