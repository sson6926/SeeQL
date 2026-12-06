import {useState} from "react";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useAiModelSelection} from "@hooks/ai/useAiModelSelection.js";
import {AI_MESSAGES} from "@constants/aiConstants.js";
import {getAiErrorMessage} from "@utils/ai/aiHelpers.js";
import {useAiConversations} from "./useAiConversations.js";
import {useAiChat} from "./useAiChat.js";

export const useProblemAiAssistant = ({problemSlug, sql}) => {
    const [includeSql, setIncludeSql] = useState(true);
    const renameDialog = useDialog();
    const deleteDialog = useDialog();
    const {showError} = useAppSnackbar();
    const modelPicker = useAiModelSelection();
    const conversations = useAiConversations(problemSlug);
    const chat = useAiChat({conversationId: conversations.data.activeId, problemSlug});

    const handleSend = async (text) => {
        if (chat.isStreaming) return;
        try {
            const conversationId = await conversations.actions.ensureConversation(text);
            chat.send({targetId: conversationId, text, sql: includeSql ? sql : "", modelId: modelPicker.selectedModelId});
        } catch (error) {
            showError(getAiErrorMessage(error, AI_MESSAGES.CREATE_ERROR));
        }
    };

    const handleRename = async (title) => {
        await conversations.actions.rename(conversations.data.activeId, title);
        renameDialog.closeDialog();
    };

    const handleDelete = async () => {
        await conversations.actions.remove(conversations.data.activeId);
        deleteDialog.closeDialog();
    };

    return {
        conversation: {
            items: conversations.data.items,
            activeId: conversations.data.activeId,
            activeTitle: conversations.data.activeConversation?.title || "",
            isLoading: conversations.data.isLoading
        },
        chat: {
            messages: chat.messages,
            isLoading: chat.isLoading,
            isError: chat.isError || conversations.data.isError,
            isStreaming: chat.isStreaming,
            isSending: chat.isStreaming || conversations.status.isCreating
        },
        composer: {
            includeSql,
            onIncludeSqlChange: setIncludeSql,
            modelPicker
        },
        dialogs: {
            renameDialog,
            deleteDialog
        },
        actions: {
            onSelect: conversations.actions.select,
            onNewConversation: conversations.actions.startDraft,
            onSend: handleSend,
            onStop: chat.stop,
            onRename: handleRename,
            onDelete: handleDelete,
            isRenaming: conversations.status.isRenaming,
            isDeleting: conversations.status.isDeleting
        }
    };
};