import {useState} from "react";
import {
    Box,
    Button,
    Card
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {GridView, ViewList} from "@mui/icons-material";
import {useMobileMode} from "@hooks/useMobileMode.js";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {ResponsiveTable} from "./ResponsiveTable.jsx";
import {ResponsiveCardList} from "./ResponsiveCardList.jsx";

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
    cardGridProps = {xs: 12, md: 6},
    tableMinWidth = 700,
    showViewToggle = true,
    defaultViewMode = "table",
    toolbarActions = null
}) => {
    const {isMobileMode} = useMobileMode(mobileBreakpoint);
    const [viewMode, setViewMode] = useState(defaultViewMode);

    const isCardView = isMobileMode || viewMode === "card";

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
            {(toolbarActions || (!isMobileMode && showViewToggle)) && (
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: toolbarActions ? "space-between" : "flex-end",
                        alignItems: {xs: "stretch", sm: "center"},
                        gap: 1.5
                    }}
                >
                    {toolbarActions && (
                        <Box sx={{flex: 1, minWidth: 0}}>
                            {toolbarActions}
                        </Box>
                    )}

                    {!isMobileMode && showViewToggle && (
                        <Box
                            sx={(theme) => ({
                                display: "inline-flex",
                                alignSelf: {xs: "flex-end", sm: "center"},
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
                    )}
                </Box>
            )}

            {isCardView ? (
                <ResponsiveCardList
                    columns={columns}
                    data={data}
                    keyExtractor={keyExtractor}
                    emptyMessage={emptyMessage}
                    renderCard={renderMobileCard}
                    onActionClick={onActionClick}
                    hasActions={hasActions}
                    actionAriaLabel={actionAriaLabel}
                    cardBorderRadius={cardBorderRadius}
                    gridProps={cardGridProps}
                />
            ) : (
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
                    <ResponsiveTable
                        columns={columns}
                        data={data}
                        keyExtractor={keyExtractor}
                        orderBy={orderBy}
                        order={order}
                        onRequestSort={onRequestSort}
                        emptyMessage={emptyMessage}
                        onActionClick={onActionClick}
                        hasActions={hasActions}
                        actionColumnLabel={actionColumnLabel}
                        actionAriaLabel={actionAriaLabel}
                        tableMinWidth={tableMinWidth}
                    />
                </Card>
            )}

            <ServerPagination
                page={page}
                pageSize={rowsPerPage}
                rowCount={totalCount}
                onPageChange={onPageChange}
                onPageSizeChange={onRowsPerPageChange}
                pageSizeOptions={rowsPerPageOptions}
            />
        </Box>
    );
};
