import {Suspense} from "react";
import {Box} from "@mui/material";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {useProblemAiAssistant} from "../../hooks/useProblemAiAssistant.js";
import {AiConversationBar} from "./AiConversationBar.jsx";
import {AiMessageList} from "./AiMessageList.jsx";
import {AiChatComposer} from "./AiChatComposer.jsx";
import {AiRenameConversationDialog} from "./AiRenameConversationDialog.jsx";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const ProblemAiAssistantTab = ({problemSlug, sql, isVisible}) => {
    const {conversation, chat, composer, dialogs, actions} = useProblemAiAssistant({problemSlug, sql});
    const {renameDialog, deleteDialog} = dialogs;

    return (
        <Box sx={{flex: 1, minHeight: {xs: 420, lg: 0}, display: isVisible ? "flex" : "none", flexDirection: "column"}}>
            <AiConversationBar
                conversation={conversation}
                isBusy={chat.isSending}
                actions={{
                    onSelect: actions.onSelect,
                    onNewConversation: actions.onNewConversation,
                    onOpenRename: () => renameDialog.openDialog(),
                    onOpenDelete: () => deleteDialog.openDialog()
                }}
            />
            <AiMessageList chat={chat} onPromptClick={actions.onSend} />
            <AiChatComposer
                composer={composer}
                isSending={chat.isSending}
                isStreaming={chat.isStreaming}
                onSend={actions.onSend}
                onStop={actions.onStop}
            />
            {renameDialog.isOpen && (
                <AiRenameConversationDialog
                    open={renameDialog.isOpen}
                    initialTitle={conversation.activeTitle}
                    onClose={renameDialog.closeDialog}
                    onConfirm={actions.onRename}
                    loading={actions.isRenaming}
                />
            )}
            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={actions.onDelete}
                        entityLabel="hội thoại"
                        itemName={conversation.activeTitle}
                        description="Toàn bộ tin nhắn trong hội thoại này sẽ bị xóa vĩnh viễn và không thể hoàn tác."
                        confirmText="Xóa hội thoại"
                    />
                )}
            </Suspense>
        </Box>
    );
};