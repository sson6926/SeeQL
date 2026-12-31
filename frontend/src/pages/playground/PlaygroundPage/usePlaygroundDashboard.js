import {useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {PLAYGROUND_FALLBACK_ENGINE, PLAYGROUND_TEMPLATES} from "@constants/playgroundConstants.js";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {
    createPlaygroundSession,
    deletePlaygroundSession,
    getPlaygroundDefaults,
    getPlaygroundSessions
} from "@services/playgroundService.js";

export const usePlaygroundDashboard = (userId) => {
    const navigate = useNavigate();
    const {showSuccess, showError} = useAppSnackbar();

    const {data, isPending, isError, refetch} = useQuery({
        queryKey: ["playgrounds", userId],
        queryFn: getPlaygroundSessions,
        staleTime: 0,
        refetchInterval: 15000
    });

    const {data: config} = useQuery({
        queryKey: ["playground-defaults"],
        queryFn: getPlaygroundDefaults,
        refetchInterval: 15000
    });

    const engines = useMemo(
        () => (config?.engines?.length ? config.engines : [PLAYGROUND_FALLBACK_ENGINE]),
        [config]
    );

    const defaultEngine = useMemo(() => {
        const defaultId = config?.defaultEngine || engines[0].id;
        return engines.find((item) => item.id === defaultId) || engines[0];
    }, [config, engines]);

    const getEngineLabel = (engineId) => {
        return engines.find((item) => item.id === engineId)?.displayName || engineId || defaultEngine.displayName;
    };

    const ttl = config?.ttl ?? defaultEngine.limits?.ttl ?? "…";
    const session = data?.[0] || null;

    const [form, setForm] = useState(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isBusy, setIsBusy] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const selectedEngine = form
        ? (engines.find((item) => item.id === form.engine) || defaultEngine)
        : defaultEngine;

    const availableTemplates = useMemo(() => {
        const allowed = selectedEngine.datasets;
        if (!allowed?.length) return PLAYGROUND_TEMPLATES;
        return PLAYGROUND_TEMPLATES.filter((item) => allowed.includes(item.key));
    }, [selectedEngine]);

    const openCreateDialog = (datasetKey = "empty") => {
        const template = PLAYGROUND_TEMPLATES.find((item) => item.key === datasetKey) || PLAYGROUND_TEMPLATES[0];
        setErrorMessage("");
        setForm({
            engine: defaultEngine.id,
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
            const nextDataset = nextEngine.datasets?.includes(prev.dataset)
                ? prev.dataset
                : (nextEngine.datasets?.[0] || "empty");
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
            await refetch();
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
        session,
        engines,
        defaultEngine,
        selectedEngine,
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
