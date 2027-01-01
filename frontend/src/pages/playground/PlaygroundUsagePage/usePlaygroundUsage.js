import {useMemo, useState} from "react";
import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {PLAYGROUND_FALLBACK_ENGINE} from "@constants/playgroundConstants.js";
import {
    getPlaygroundDefaults,
    getPlaygroundSessions,
    getPlaygroundUsage,
    getPlaygroundUsageHistory
} from "@services/playgroundService.js";

const HISTORY_PAGE_SIZE = 10;

export const usePlaygroundUsage = (userId) => {
    const [page, setPage] = useState(1);
    const [engineFilter, setEngineFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const {
        data: usage,
        isPending: isUsagePending,
        isError: isUsageError,
        isFetching: isUsageFetching,
        refetch: refetchUsage
    } = useQuery({
        queryKey: ["playground-usage", userId],
        queryFn: () => getPlaygroundUsage({months: 6}),
        staleTime: 10000,
        refetchInterval: 30000
    });

    const {
        data: historyPayload,
        isPending: isHistoryPending,
        isError: isHistoryError,
        refetch: refetchHistory
    } = useQuery({
        queryKey: ["playground-usage-history", userId, page, engineFilter, statusFilter],
        queryFn: () => getPlaygroundUsageHistory({
            page,
            size: HISTORY_PAGE_SIZE,
            engine: engineFilter,
            status: statusFilter
        }),
        placeholderData: keepPreviousData,
        staleTime: 10000,
        refetchInterval: 30000
    });

    const {data: defaults} = useQuery({
        queryKey: ["playground-defaults", userId],
        queryFn: getPlaygroundDefaults,
        staleTime: 30000
    });

    const {data: sessions} = useQuery({
        queryKey: ["playgrounds", userId],
        queryFn: getPlaygroundSessions,
        staleTime: 10000,
        refetchInterval: 15000
    });

    const activeSession = sessions?.[0] || null;

    const engines = useMemo(
        () => (defaults?.engines?.length ? defaults.engines : [PLAYGROUND_FALLBACK_ENGINE]),
        [defaults]
    );

    const engineNameMap = useMemo(() => {
        const map = new Map();
        engines.forEach((item) => map.set(item.id, item.displayName));
        return map;
    }, [engines]);

    const datasetNameMap = useMemo(() => {
        const map = new Map();
        (defaults?.datasets || []).forEach((item) => map.set(item.key, item.name));
        return map;
    }, [defaults]);

    const getEngineName = (engineId) => engineNameMap.get(engineId) || engineId;
    const getDatasetName = (datasetKey) => datasetNameMap.get(datasetKey) || datasetKey;

    const handleEngineFilterChange = (nextEngine) => {
        setEngineFilter(nextEngine);
        setPage(1);
    };

    const handleStatusFilterChange = (nextStatus) => {
        setStatusFilter(nextStatus);
        setPage(1);
    };

    const handleRefresh = () => {
        refetchUsage();
        refetchHistory();
    };

    return {
        usage,
        quota: usage?.quota || defaults?.quota || null,
        activeSession,
        engines,
        historyItems: historyPayload?.items || [],
        historyTotal: historyPayload?.total || 0,
        page,
        pageSize: HISTORY_PAGE_SIZE,
        setPage,
        engineFilter,
        statusFilter,
        handleEngineFilterChange,
        handleStatusFilterChange,
        isUsagePending,
        isUsageError,
        isUsageFetching,
        isHistoryPending,
        isHistoryError,
        getEngineName,
        getDatasetName,
        handleRefresh
    };
};
