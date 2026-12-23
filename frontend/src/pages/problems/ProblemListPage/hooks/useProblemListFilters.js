import {useCallback, useMemo, useState} from "react";

export const useProblemListFilters = ({canViewInternalDetails, fixedStatus = ""}) => {
    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        selectedTopic: "",
        selectedDifficulty: "",
        selectedStatus: "",
        selectedVisibility: "",
        onlyMine: false,
        orderBy: "createdAt",
        order: "desc",
        page: 0,
        rowsPerPage: 20
    });

    const apiParams = useMemo(() => {
        const params = {
            page: queryParams.page,
            size: queryParams.rowsPerPage
        };

        if (queryParams.searchTerm?.trim()) {
            params.keyword = queryParams.searchTerm.trim();
        }

        if (queryParams.selectedDifficulty) {
            params.difficulty = queryParams.selectedDifficulty;
        }

        if (canViewInternalDetails) {
            const effectiveStatus = fixedStatus || queryParams.selectedStatus;
            if (effectiveStatus) {
                params.status = effectiveStatus;
            }
        }

        if (canViewInternalDetails && queryParams.selectedVisibility) {
            params.visibility = queryParams.selectedVisibility;
        }

        if (canViewInternalDetails && queryParams.onlyMine) {
            params.mine = true;
        }

        if (queryParams.selectedTopic) {
            const topicNum = Number(queryParams.selectedTopic);
            if (!isNaN(topicNum) && topicNum > 0) {
                params.topicId = topicNum;
            }
        }

        if (queryParams.orderBy) {
            params.sort = `${queryParams.orderBy},${queryParams.order}`;
        }

        return params;
    }, [canViewInternalDetails, fixedStatus, queryParams]);

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

    const handleRequestSort = useCallback((property) => {
        setQueryParams((prev) => {
            const isAsc = prev.orderBy === property && prev.order === "asc";
            return {
                ...prev,
                order: isAsc ? "desc" : "asc",
                orderBy: property,
                page: 0
            };
        });
    }, []);

    const handleChangePage = useCallback((eventOrNewPage, maybeNewPage) => {
        const newPage = typeof maybeNewPage === "number"
            ? maybeNewPage
            : (typeof eventOrNewPage === "number" ? eventOrNewPage : 0);
        setQueryParams((prev) => ({...prev, page: newPage}));
    }, []);

    const handleChangeRowsPerPage = useCallback((eventOrValue) => {
        const value = typeof eventOrValue === "object"
            ? eventOrValue?.target?.value
            : eventOrValue;

        const rows = parseInt(value, 10) || 20;
        setQueryParams((prev) => ({
            ...prev,
            rowsPerPage: rows,
            page: 0
        }));
    }, []);

    const handleResetFilters = useCallback(() => {
        setQueryParams((prev) => ({
            ...prev,
            searchTerm: "",
            selectedTopic: "",
            selectedDifficulty: "",
            selectedStatus: "",
            selectedVisibility: "",
            page: 0
        }));
    }, []);

    const isFiltered = Boolean(
        queryParams.searchTerm?.trim() ||
        queryParams.selectedTopic ||
        queryParams.selectedDifficulty ||
        queryParams.selectedStatus ||
        queryParams.selectedVisibility
    );

    return {
        apiParams,
        queryParams,
        filters: {
            searchTerm: queryParams.searchTerm,
            onSearchChange: (val) => updateQueryParams({searchTerm: val, page: 0}),
            selectedTopic: queryParams.selectedTopic,
            onTopicChange: (val) => updateQueryParams({selectedTopic: val, page: 0}),
            selectedDifficulty: queryParams.selectedDifficulty,
            onDifficultyChange: (val) => updateQueryParams({selectedDifficulty: val, page: 0}),
            selectedStatus: queryParams.selectedStatus,
            onStatusChange: (val) => updateQueryParams({selectedStatus: val, page: 0}),
            selectedVisibility: queryParams.selectedVisibility,
            onVisibilityChange: (val) => updateQueryParams({selectedVisibility: val, page: 0}),
            onlyMine: queryParams.onlyMine,
            onMineChange: (val) => updateQueryParams({onlyMine: Boolean(val), selectedStatus: "", page: 0}),
            onResetFilters: handleResetFilters,
            isFiltered
        },
        pagination: {
            page: queryParams.page,
            rowsPerPage: queryParams.rowsPerPage,
            onPageChange: handleChangePage,
            onRowsPerPageChange: handleChangeRowsPerPage
        },
        sorting: {
            orderBy: queryParams.orderBy,
            order: queryParams.order,
            onRequestSort: handleRequestSort
        }
    };
};