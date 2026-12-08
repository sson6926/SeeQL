import {useCallback, useMemo, useState} from "react";
import {useMutation} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useAiModelSelection} from "@hooks/ai/useAiModelSelection.js";
import {diagnoseSql} from "@services/aiService.js";
import {AI_LIMITS, AI_MESSAGES} from "@constants/aiConstants.js";
import {getAiErrorMessage, mapDiagnoseMarkers} from "@utils/ai/aiHelpers.js";

export const useSqlDiagnose = ({problemSlug, sql}) => {
    const [result, setResult] = useState(null);
    const {showError} = useAppSnackbar();
    const {selectedModelId} = useAiModelSelection();

    const {mutate, isPending} = useMutation({
        mutationFn: diagnoseSql,
        onSuccess: setResult,
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.DIAGNOSE_ERROR))
    });

    const markers = useMemo(() => mapDiagnoseMarkers(result?.markers), [result]);

    const onExplain = useCallback((executionError) => {
        if (!problemSlug) return;
        if (!sql.trim()) {
            showError(AI_MESSAGES.EMPTY_SQL);
            return;
        }
        mutate({
            problem_id: problemSlug,
            sql,
            execution_error: executionError ? executionError.slice(0, AI_LIMITS.EXECUTION_ERROR_MAX_LENGTH) : null,
            model_id: selectedModelId
        });
    }, [mutate, problemSlug, selectedModelId, showError, sql]);

    const onClear = useCallback(() => setResult(null), []);

    return {
        result,
        markers,
        isLoading: isPending,
        onExplain,
        onClear
    };
};