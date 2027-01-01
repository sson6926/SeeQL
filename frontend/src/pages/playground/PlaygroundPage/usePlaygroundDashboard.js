import {useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {PLAYGROUND_FALLBACK_DATASET, PLAYGROUND_FALLBACK_ENGINE} from "@constants/playgroundConstants.js";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDefaultSqlEngine} from "@stores/useUserPreferencesStore.js";
import {
    createPlaygroundSession,
    deletePlaygroundSession,
    getPlaygroundDefaults,
    getPlaygroundSessions
} from "@services/playgroundService.js";

const supportsEngine = (template, engineId) => {
    if (!template?.engineIds?.length) return true;
    return template.engineIds.includes(engineId);
};

export const usePlaygroundDashboard = (userId) => {
    const navigate = useNavigate();
    const {showSuccess, showError} = useAppSnackbar();
    const preferredSqlEngine = useDefaultSqlEngine();

    const {data, isPending: isSessionsPending, isError, refetch} = useQuery({
        queryKey: ["playgrounds", userId],
        queryFn: getPlaygroundSessions,
        staleTime: 0,
        refetchInterval: 15000
    });

    const {data: config, isPending: isConfigPending, refetch: refetchConfig} = useQuery({
        queryKey: ["playground-defaults", userId],
        queryFn: getPlaygroundDefaults,
        refetchInterval: 15000
    });

    const quota = config?.quota || null;
    const isQuotaExhausted = Boolean(
        quota?.enabled
        && quota?.enforcementMode === "hard"
        && !quota?.unlimited
        && quota?.remainingSec != null
        && quota.remainingSec < (quota.minSessionSec || 300)
    );

    const engines = useMemo(
        () => (config?.engines?.length ? config.engines : [PLAYGROUND_FALLBACK_ENGINE]),
        [config]
    );

    const defaultEngine = useMemo(() => {
        if (preferredSqlEngine) {
            const normalizedPreferred = String(preferredSqlEngine).toLowerCase();
            const matchedPreferred = engines.find(
                (item) => String(item.id).toLowerCase() === normalizedPreferred
            );
            if (matchedPreferred) return matchedPreferred;
        }
        const defaultId = config?.defaultEngine || engines[0].id;
        return engines.find((item) => item.id === defaultId) || engines[0];
    }, [config, engines, preferredSqlEngine]);

    const templates = useMemo(() => {
        if (Array.isArray(config?.datasets)) {
            return config.datasets;
        }
        return config ? [] : [PLAYGROUND_FALLBACK_DATASET];
    }, [config]);

    const getEngineLabel = (engineId) => {
        return engines.find((item) => item.id === engineId)?.displayName || engineId || defaultEngine.displayName;
    };

    const ttl = defaultEngine.limits?.ttl ?? "…";
    const session = data?.[0] || null;
    const isPending = isSessionsPending || (!config && isConfigPending);

    const [form, setForm] = useState(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isBusy, setIsBusy] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const selectedEngine = form
        ? (engines.find((item) => item.id === form.engine) || defaultEngine)
        : defaultEngine;

    const availableTemplates = useMemo(() => {
        const filtered = templates.filter((item) => supportsEngine(item, selectedEngine.id));
        return filtered.length > 0 ? filtered : templates;
    }, [selectedEngine, templates]);

    const openCreateDialog = (datasetKey) => {
        const fallback = templates.find((item) => item.key === "empty") || templates[0] || PLAYGROUND_FALLBACK_DATASET;
        const template = (datasetKey ? templates.find((item) => item.key === datasetKey) : null) || fallback;
        const initialEngine = supportsEngine(template, defaultEngine.id)
            ? defaultEngine
            : (engines.find((eng) => supportsEngine(template, eng.id)) || defaultEngine);
        setErrorMessage("");
        setForm({
            engine: initialEngine.id,
            dataset: template.key,
            name: template.name
        });
    };

    const closeCreateDialog = () => {
        if (!isBusy) setForm(null);
    };

    const updateFormEngine = (nextEngineId) => {
        const nextEngine = engines.find((item) => item.id === nextEngineId) || defaultEngine;
        setForm((prev) => {
            if (!prev) return prev;
            const compatible = templates.filter((item) => supportsEngine(item, nextEngine.id));
            const keepsCurrent = compatible.some((item) => item.key === prev.dataset);
            const nextDataset = keepsCurrent
                ? prev.dataset
                : (compatible[0]?.key || "empty");
            return {...prev, engine: nextEngine.id, dataset: nextDataset};
        });
    };

    const handleCreateSession = async () => {
        if (!form?.name?.trim()) return;
        setIsBusy(true);
        setErrorMessage("");
        try {
            const result = await createPlaygroundSession(form);
            navigate(PLAYGROUND_PATHS.DETAIL(result.id));
        } catch (err) {
            const detail = err.response?.data?.detail;
            const message = typeof detail === "string" ? detail : "Không thể tạo phiên Playground.";
            setErrorMessage(message);
            showError(message);
            setForm(null);
            refetch();
            refetchConfig();
        } finally {
            setIsBusy(false);
        }
    };

    const handleDeleteSession = async () => {
        if (!session) return;
        setIsBusy(true);
        setErrorMessage("");
        try {
            await deletePlaygroundSession(session.id);
            showSuccess("Đã xóa phiên Playground.");
            await Promise.all([refetch(), refetchConfig()]);
        } catch {
            const message = "Không thể xóa phiên Playground.";
            setErrorMessage(message);
            showError(message);
        } finally {
            setIsBusy(false);
        }
    };

    const handleOpenSession = () => {
        if (session) navigate(PLAYGROUND_PATHS.DETAIL(session.id));
    };

    return {
        data,
        config,
        quota,
        isQuotaExhausted,
        session,
        engines,
        defaultEngine,
        selectedEngine,
        templates,
        availableTemplates,
        ttl,
        isPending,
        isError,
        isBusy,
        errorMessage,
        form,
        setForm,
        isDeleteOpen,
        setIsDeleteOpen,
        getEngineLabel,
        openCreateDialog,
        closeCreateDialog,
        updateFormEngine,
        handleCreateSession,
        handleDeleteSession,
        handleOpenSession
    };
};
