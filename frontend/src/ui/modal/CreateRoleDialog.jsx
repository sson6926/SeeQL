import {useState} from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography
} from "@mui/material";
import {AddModeratorOutlined} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";

export const CreateRoleDialog = ({
    open = false,
    onClose,
    onConfirm,
    loading = false
}) => {
    const [name, setName] = useState("");

    const handleClose = () => {
        setName("");
        onClose?.();
    };

    const handleConfirm = () => {
        if (name.trim() && onConfirm) {
            onConfirm(name.trim());
            setName("");
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="create-role-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 440,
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
                id="create-role-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2,
                    color: "text.primary"
                }}
            >
                <AddModeratorOutlined sx={{color: "primary.main", fontSize: 24}} />
                Thêm vai trò mới
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                    Nhập tên định danh cho vai trò mới trong hệ thống (ví dụ: MANAGER, MODERATOR,...)
                </Typography>

                <FormInput
                    label="Tên vai trò"
                    required
                    placeholder="Nhập mã vai trò (vd: MODERATOR)..."
                    value={name}
                    onChange={(e) => setName(e.target.value.toUpperCase())}
                    autoFocus
                />
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={handleClose}
                    variant="text"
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
                    onClick={handleConfirm}
                    variant="contained"
                    color="primary"
                    disabled={loading || !name.trim()}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {loading ? "Đang tạo..." : "Tạo vai trò"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateRoleDialog;
