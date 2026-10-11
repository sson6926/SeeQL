import {useState} from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack} from "@mui/material";
import {CategoryOutlined} from "@mui/icons-material";
import {z} from "zod";
import {FormInput} from "@ui/form/FormInput.jsx";

const createTopicSchema = z.object({
    name: z.string().trim().min(1, "Tên chủ đề không được để trống")
});

export const CreateTopicDialog = ({
    open = false,
    onClose,
    onConfirm,
    loading = false
}) => {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const handleClose = () => {
        setName("");
        setError("");
        onClose?.();
    };

    const handleConfirm = () => {
        const result = createTopicSchema.safeParse({name});
        if (!result.success) {
            setError(result.error.issues[0]?.message || "Tên chủ đề không hợp lệ");
            return;
        }

        onConfirm?.({name: name.trim()});
        handleClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="create-topic-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: (e) => {
                        e.preventDefault();
                        handleConfirm();
                    },
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 520,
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
            <DialogTitle
                id="create-topic-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2.5,
                    color: "text.primary"
                }}
            >
                <CategoryOutlined sx={{color: "primary.main", fontSize: 24}} />
                Tạo chủ đề mới
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <Stack spacing={2}>
                    <FormInput
                        label="Tên chủ đề"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError("");
                        }}
                        error={Boolean(error)}
                        helperText={error}
                        placeholder="Ví dụ: SELECT, JOIN, GROUP BY..."
                        fullWidth
                        autoFocus
                    />
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={handleClose}
                    variant="text"
                    type="button"
                    disabled={loading}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary"
                    }}
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {loading ? "Đang tạo..." : "Tạo chủ đề"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateTopicDialog;
