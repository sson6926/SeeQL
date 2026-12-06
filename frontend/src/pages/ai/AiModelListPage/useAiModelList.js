import {useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {createModel, deleteModel, getAdminModels, testModelPayload, testSavedModel, updateModel} from "@services/aiService.js";
import {AI_MESSAGES, AI_QUERY_KEYS} from "@constants/aiConstants.js";
import {getAiErrorMessage} from "@utils/ai/aiHelpers.js";

const MODELS_KEY = [AI_QUERY_KEYS.ADMIN_MODELS];

export const useAiModelList = () => {
    const [testingId, setTestingId] = useState(null);
    const formDialog = useDialog();
    const deleteDialog = useDialog();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const {data, isLoading, isError} = useQuery({queryKey: MODELS_KEY, queryFn: getAdminModels});

    const refresh = () => queryClient.invalidateQueries({queryKey: MODELS_KEY});

    const saveMutation = useMutation({
        mutationFn: ({id, payload}) => (id ? updateModel(id, payload) : createModel(payload)),
        onSuccess: () => {
            refresh();
            formDialog.closeDialog();
            showSuccess(AI_MESSAGES.MODEL_SAVE_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.MODEL_SAVE_ERROR))
    });

    const deleteMutation = useMutation({
        mutationFn: deleteModel,
        onSuccess: () => {
            refresh();
            deleteDialog.closeDialog();
            showSuccess(AI_MESSAGES.MODEL_DELETE_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.MODEL_DELETE_ERROR))
    });

    const defaultMutation = useMutation({
        mutationFn: (id) => updateModel(id, {is_default: true}),
        onSuccess: () => {
            refresh();
            showSuccess(AI_MESSAGES.MODEL_DEFAULT_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.MODEL_SAVE_ERROR))
    });

    const showTestResult = (result) => {
        const message = `${result.detail} Độ trễ ${result.latency_ms} ms.`;
        if (result.ok) {
            showSuccess(message);
            return;
        }
        showError(message);
    };

    const runTest = async (key, request) => {
        setTestingId(key);
        try {
            showTestResult(await request());
        } catch (error) {
            showError(getAiErrorMessage(error, AI_MESSAGES.MODEL_TEST_ERROR));
        } finally {
            setTestingId(null);
        }
    };

    const handleTestDraft = (payload, editingId) => runTest(editingId || "draft", () => (
        payload.api_key ? testModelPayload(payload) : testSavedModel(editingId)
    ));

    return {
        data: {
            models: data || [],
            isLoading,
            isError
        },
        dialogs: {
            formDialog,
            deleteDialog
        },
        status: {
            testingId,
            isSaving: saveMutation.isPending,
            isDeleting: deleteMutation.isPending,
            isSettingDefault: defaultMutation.isPending
        },
        actions: {
            onSave: (id, payload) => saveMutation.mutate({id, payload}),
            onDelete: (id) => deleteMutation.mutate(id),
            onSetDefault: (id) => defaultMutation.mutate(id),
            onTest: (id) => runTest(id, () => testSavedModel(id)),
            onTestDraft: handleTestDraft
        }
    };
};