import {useState} from "react";
import {Box, Button, Card} from "@mui/material";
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
    emptyMessage = "Không có dữ liệu phù hợp.",
    tableMinWidth = 700,
    toolbarActions = null,
    pagination = {},
    sorting = {},
    actions = {},
    cardConfig = {},
    ...legacyProps
}) => {
    const {
        page = legacyProps.page ?? 0,
        rowsPerPage = legacyProps.rowsPerPage ?? 10,
        rowsPerPageOptions = legacyProps.rowsPerPageOptions ?? [5, 10, 25],
        totalCount = legacyProps.totalCount ?? 0,
        onPageChange = legacyProps.onPageChange ?? (() => {}),
        onRowsPerPageChange = legacyProps.onRowsPerPageChange ?? (() => {})
    } = pagination;

    const {
        orderBy = legacyProps.orderBy ?? "",
        order = legacyProps.order ?? "asc",
        onRequestSort = legacyProps.onRequestSort ?? (() => {})
    } = sorting;

    const {
        hasActions = legacyProps.hasActions ?? false,
        onActionClick = legacyProps.onActionClick ?? null,
        actionColumnLabel = legacyProps.actionColumnLabel ?? "Thao tác",
        actionAriaLabel = legacyProps.actionAriaLabel ?? "Thao tác"
    } = actions;

    const {
        renderMobileCard = legacyProps.renderMobileCard ?? null,
        mobileBreakpoint = legacyProps.mobileBreakpoint ?? "md",
        cardBorderRadius = legacyProps.cardBorderRadius ?? 1,
        cardGridProps = legacyProps.cardGridProps ?? {xs: 12, md: 6},
        showViewToggle = legacyProps.showViewToggle ?? true,
        defaultViewMode = legacyProps.defaultViewMode ?? "table"
    } = cardConfig;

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
                                sx={(theme) => {
                                    const isSelected = viewMode === "table";
                                    const activeColor = theme.palette.mode === "dark"
                                        ? theme.palette.primary.light
                                        : theme.palette.primary.main;
                                    const activeBgColor = theme.palette.mode === "dark"
                                        ? alpha(theme.palette.primary.main, 0.16)
                                        : alpha(theme.palette.primary.main, 0.1);
                                    const activeHoverBgColor = theme.palette.mode === "dark"
                                        ? alpha(theme.palette.primary.main, 0.22)
                                        : alpha(theme.palette.primary.main, 0.14);

                                    return {
                                        textTransform: "none",
                                        borderRadius: 1,
                                        fontWeight: isSelected ? 600 : 500,
                                        fontSize: "0.8125rem",
                                        px: 1.5,
                                        py: 0.5,
                                        backgroundColor: isSelected ? activeBgColor : "transparent",
                                        backgroundImage: "none",
                                        color: isSelected ? activeColor : "text.secondary",
                                        boxShadow: "none",
                                        whiteSpace: "nowrap",
                                        "&:hover": {
                                            backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                                        }
                                    };
                                }}
                            >
                                Bảng
                            </Button>
                            <Button
                                onClick={() => setViewMode("card")}
                                size="small"
                                startIcon={<GridView sx={{fontSize: 16}} />}
                                sx={(theme) => {
                                    const isSelected = viewMode === "card";
                                    const activeColor = theme.palette.mode === "dark"
                                        ? theme.palette.primary.light
                                        : theme.palette.primary.main;
                                    const activeBgColor = theme.palette.mode === "dark"
                                        ? alpha(theme.palette.primary.main, 0.16)
                                        : alpha(theme.palette.primary.main, 0.1);
                                    const activeHoverBgColor = theme.palette.mode === "dark"
                                        ? alpha(theme.palette.primary.main, 0.22)
                                        : alpha(theme.palette.primary.main, 0.14);

                                    return {
                                        textTransform: "none",
                                        borderRadius: 1,
                                        fontWeight: isSelected ? 600 : 500,
                                        fontSize: "0.8125rem",
                                        px: 1.5,
                                        py: 0.5,
                                        backgroundColor: isSelected ? activeBgColor : "transparent",
                                        backgroundImage: "none",
                                        color: isSelected ? activeColor : "text.secondary",
                                        boxShadow: "none",
                                        whiteSpace: "nowrap",
                                        "&:hover": {
                                            backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                                        }
                                    };
                                }}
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
