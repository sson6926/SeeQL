import {useEffect, useRef} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {activateRecModel, getRecModels, getRecStatus, trainRecModel} from "@services/aiService.js";
import {AI_QUERY_KEYS, AI_REC_MESSAGES, AI_REC_POLL_INTERVAL_MS, AI_REC_TRAINING_STATE} from "@constants/aiConstants.js";
import {getAiErrorMessage} from "@utils/ai/aiHelpers.js";

const STATUS_KEY = [AI_QUERY_KEYS.REC_STATUS];
const MODELS_KEY = [AI_QUERY_KEYS.REC_MODELS];

const isRunning = (status) => status?.training?.state === AI_REC_TRAINING_STATE.RUNNING;

export const useAiRecommendation = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const wasTraining = useRef(false);

    const statusQuery = useQuery({
        queryKey: STATUS_KEY,
        queryFn: getRecStatus,
        refetchInterval: (query) => (isRunning(query.state.data) ? AI_REC_POLL_INTERVAL_MS : false)
    });
    const modelsQuery = useQuery({queryKey: MODELS_KEY, queryFn: getRecModels});
    const isTraining = isRunning(statusQuery.data);

    useEffect(() => {
        if (wasTraining.current && !isTraining) {
            queryClient.invalidateQueries({queryKey: MODELS_KEY});
        }
        wasTraining.current = isTraining;
    }, [isTraining, queryClient]);

    const refreshAll = () => {
        queryClient.invalidateQueries({queryKey: STATUS_KEY});
        queryClient.invalidateQueries({queryKey: MODELS_KEY});
    };

    const trainMutation = useMutation({
        mutationFn: trainRecModel,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: STATUS_KEY});
            showSuccess(AI_REC_MESSAGES.TRAIN_STARTED);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_REC_MESSAGES.TRAIN_ERROR))
    });

    const activateMutation = useMutation({
        mutationFn: activateRecModel,
        onSuccess: () => {
            refreshAll();
            showSuccess(AI_REC_MESSAGES.ACTIVATE_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_REC_MESSAGES.ACTIVATE_ERROR))
    });

    return {
        data: {
            status: statusQuery.data,
            models: modelsQuery.data,
            isLoading: statusQuery.isLoading || modelsQuery.isLoading,
            isError: statusQuery.isError || modelsQuery.isError
        },
        status: {
            isTraining,
            isStartingTrain: trainMutation.isPending,
            activatingVersion: activateMutation.isPending ? activateMutation.variables : null
        },
        actions: {
            onTrain: () => trainMutation.mutate(),
            onActivate: (version) => activateMutation.mutate(version)
        }
    };
};