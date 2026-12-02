import {useCallback, useMemo, useRef, useState} from "react";

export const useServerQuery = ({
    defaultFilters = {},
    defaultSort = [],
    defaultPageSize = 20
} = {}) => {
    const [filters, setFilters] = useState(defaultFilters);
    const [appliedFilters, setAppliedFilters] = useState(defaultFilters);

    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(defaultPageSize);

    const defaultSortModel = useMemo(() =>
        (Array.isArray(defaultSort) ? defaultSort : [defaultSort]),
    [defaultSort]);

    const [sortModel, setSortModel] = useState(defaultSortModel);
    const prevSortRef = useRef(sortModel);

    const queryParams = useMemo(() => {
        const currentSort = sortModel[0] || (Array.isArray(defaultSort) ? defaultSort[0] : defaultSort);
        const params = {
            page,
            size: pageSize,
            ...appliedFilters
        };

        if (currentSort && currentSort.field) {
            params.sort = `${currentSort.field},${currentSort.sort || "asc"}`;
        }

        return params;
    }, [page, pageSize, sortModel, defaultSort, appliedFilters]);

    const search = useCallback((customFilters) => {
        setPage(0);
        setAppliedFilters(customFilters ?? filters);
    }, [filters]);

    const reset = useCallback(() => {
        setFilters(defaultFilters);
        setAppliedFilters(defaultFilters);
        setPage(0);
        setSortModel(defaultSortModel);
        prevSortRef.current = defaultSortModel;
    }, [defaultFilters, defaultSortModel]);

    return {
        filters,
        setFilters,
        page,
        setPage,
        pageSize,
        setPageSize,
        sortModel,
        setSortModel,
        queryParams,
        search,
        reset,
        prevSortRef
    };
};
