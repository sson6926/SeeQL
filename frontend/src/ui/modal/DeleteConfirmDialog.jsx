import {useNavigate} from "react-router-dom";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Typography
} from "@mui/material";
import {DeleteOutlined} from "@mui/icons-material";

export const DeleteConfirmDialog = ({
    open = false,
    onClose,
    onConfirm,
    title,
    entityLabel = "",
    itemName = "",
    description,
    warningNote = "Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa không?",
    confirmText,
    cancelText = "Giữ lại",
    to
}) => {
    const navigate = useNavigate();

    const dialogTitle = title || (entityLabel ? `Xác nhận xóa ${entityLabel}?` : "Xác nhận xóa?");
    const dialogDescription =
        description ||
        `Dữ liệu này cùng toàn bộ thông tin và bản ghi liên quan sẽ bị xóa vĩnh viễn khỏi hệ thống.`;
    const displayConfirmText = confirmText || (entityLabel ? `Xóa ${entityLabel}` : "Xóa");

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        } else if (to) {
            navigate(to);
        }
        onClose?.();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="delete-confirm-title"
            aria-describedby="delete-confirm-description"
            slotProps={{
                paper: {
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
            <DialogTitle
                id="delete-confirm-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2,
                    color: "error.main"
                }}
            >
                <DeleteOutlined sx={{color: "error.main", fontSize: 24}} />
                {dialogTitle}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                {itemName && (
                    <Typography
                        variant="body2"
                        sx={{
                            fontWeight: 700,
                            color: "text.primary",
                            p: 1.5,
                            borderRadius: 1.5,
                            backgroundColor: "action.hover",
                            mb: 2
                        }}
                    >
                        {entityLabel ? `${entityLabel.charAt(0).toUpperCase() + entityLabel.slice(1)}: ` : ""}{itemName}
                    </Typography>
                )}

                <DialogContentText
                    id="delete-confirm-description"
                    sx={{
                        color: "text.secondary",
                        fontSize: "0.875rem",
                        lineHeight: 1.75,
                        mb: 1.5
                    }}
                >
                    {dialogDescription}
                </DialogContentText>
                {warningNote && (
                    <Typography
                        variant="caption"
                        sx={{
                            display: "block",
                            color: "text.secondary",
                            fontSize: "0.8125rem",
                            lineHeight: 1.75
                        }}
                    >
                        {warningNote}
                    </Typography>
                )}
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={handleConfirm}
                    variant="text"
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary",
                        "&:hover": {
                            color: "error.main",
                            backgroundColor: "action.hover"
                        }
                    }}
                >
                    {displayConfirmText}
                </Button>
                <Button
                    onClick={onClose}
                    variant="contained"
                    color="primary"
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {cancelText}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteConfirmDialog;

