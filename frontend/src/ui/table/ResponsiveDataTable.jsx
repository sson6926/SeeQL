import {useState} from "react";
import {Box, Card} from "@mui/material";
import {useMobileMode} from "@hooks/useMobileMode.js";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {ResponsiveTable} from "./ResponsiveTable.jsx";
import {ResponsiveCardList} from "./ResponsiveCardList.jsx";
import {ViewModeToggle} from "./ViewModeToggle.jsx";

export {ViewModeToggle};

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
    onRowClick = null,
    ...legacyProps
}) => {
    const {
        page = legacyProps.page ?? 0,
        rowsPerPage = legacyProps.rowsPerPage ?? 20,
        rowsPerPageOptions = legacyProps.rowsPerPageOptions ?? [20, 50, 100],
        totalCount = legacyProps.totalCount ?? 0,
        onPageChange = legacyProps.onPageChange ?? (() => {}),
        onRowsPerPageChange = pagination.onRowsPerPageChange ?? pagination.onPageSizeChange ?? legacyProps.onRowsPerPageChange ?? legacyProps.onPageSizeChange ?? (() => {})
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
        defaultViewMode = legacyProps.defaultViewMode ?? "table",
        viewMode: controlledViewMode,
        onViewModeChange
    } = cardConfig;

    const {isMobileMode} = useMobileMode(mobileBreakpoint);
    const [internalViewMode, setInternalViewMode] = useState(defaultViewMode);
    const viewMode = controlledViewMode !== undefined ? controlledViewMode : internalViewMode;
    const setViewMode = onViewModeChange || setInternalViewMode;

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
                    {!isMobileMode && showViewToggle && (
                        <ViewModeToggle
                            viewMode={viewMode}
                            onChange={setViewMode}
                            sx={{alignSelf: {xs: "flex-start", sm: "center"}}}
                        />
                    )}

                    {toolbarActions && (
                        <Box sx={{flex: 1, minWidth: 0}}>
                            {toolbarActions}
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
                        onRowClick={onRowClick || legacyProps.onRowClick}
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
