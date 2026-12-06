import {useCallback, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {createConversation, deleteConversation, getConversations, renameConversation} from "@services/aiService.js";
import {AI_LIMITS, AI_MESSAGES, AI_QUERY_KEYS} from "@constants/aiConstants.js";
import {buildConversationTitle, getAiErrorMessage} from "@utils/ai/aiHelpers.js";

export const useAiConversations = (problemSlug) => {
    const [selectedId, setSelectedId] = useState(null);
    const [isDraft, setIsDraft] = useState(false);
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const listKey = [AI_QUERY_KEYS.CONVERSATIONS, problemSlug];

    const {data, isLoading, isError} = useQuery({
        queryKey: listKey,
        queryFn: () => getConversations(problemSlug),
        enabled: Boolean(problemSlug)
    });

    const items = data || [];
    const hasSelected = items.some((item) => item.id === selectedId);
    const fallbackId = items[0]?.id || null;
    const activeId = isDraft ? null : (hasSelected ? selectedId : fallbackId);

    const createMutation = useMutation({mutationFn: createConversation});

    const renameMutation = useMutation({
        mutationFn: ({id, title}) => renameConversation(id, title),
        onSuccess: (updated) => {
            queryClient.setQueryData(listKey, (prev) => prev?.map((item) => (item.id === updated.id ? updated : item)));
            showSuccess(AI_MESSAGES.RENAME_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.RENAME_ERROR))
    });

    const deleteMutation = useMutation({
        mutationFn: deleteConversation,
        onSuccess: (_, id) => {
            queryClient.setQueryData(listKey, (prev) => prev?.filter((item) => item.id !== id));
            showSuccess(AI_MESSAGES.DELETE_SUCCESS);
        },
        onError: (error) => showError(getAiErrorMessage(error, AI_MESSAGES.DELETE_ERROR))
    });

    const select = useCallback((id) => {
        setSelectedId(id);
        setIsDraft(false);
    }, []);

    const startDraft = useCallback(() => setIsDraft(true), []);

    const ensureConversation = async (text) => {
        if (activeId) return activeId;
        const created = await createMutation.mutateAsync({
            problem_id: problemSlug,
            title: buildConversationTitle(text, AI_LIMITS.AUTO_TITLE_LENGTH)
        });
        queryClient.setQueryData(listKey, (prev) => [created, ...(prev || [])]);
        select(created.id);
        return created.id;
    };

    return {
        data: {
            items,
            activeId,
            activeConversation: items.find((item) => item.id === activeId) || null,
            isLoading,
            isError
        },
        status: {
            isCreating: createMutation.isPending,
            isRenaming: renameMutation.isPending,
            isDeleting: deleteMutation.isPending
        },
        actions: {
            select,
            startDraft,
            ensureConversation,
            rename: (id, title) => renameMutation.mutateAsync({id, title}),
            remove: (id) => deleteMutation.mutateAsync(id)
        }
    };
};