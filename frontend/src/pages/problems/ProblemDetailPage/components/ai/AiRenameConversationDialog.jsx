import {useState} from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {AI_LIMITS} from "@constants/aiConstants.js";

export const AiRenameConversationDialog = ({open, initialTitle, onClose, onConfirm, loading}) => {
    const [title, setTitle] = useState(initialTitle);
    const trimmedTitle = title.trim();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="rename-conversation-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: (e) => {
                        e.preventDefault();
                        if (trimmedTitle) onConfirm(trimmedTitle);
                    },
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 480,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle id="rename-conversation-dialog-title" sx={{fontWeight: 700, fontSize: "1.125rem", p: 0, mb: 2, color: "text.primary"}}>
                Đổi tên hội thoại
            </DialogTitle>
            <DialogContent sx={{p: 0, mb: 3}}>
                <FormInput
                    label="Tên hội thoại"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    error={!trimmedTitle}
                    helperText={trimmedTitle ? "" : "Tên hội thoại không được để trống"}
                    slotProps={{htmlInput: {maxLength: AI_LIMITS.TITLE_MAX_LENGTH}}}
                    autoFocus
                />
            </DialogContent>
            <DialogActions sx={{p: 0, gap: 1, justifyContent: "flex-end"}}>
                <Button color="inherit" onClick={onClose} disabled={loading} sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}>
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading || !trimmedTitle}
                    sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, boxShadow: "none"}}
                >
                    Lưu
                </Button>
            </DialogActions>
        </Dialog>
    );
};