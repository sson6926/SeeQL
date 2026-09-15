import {useNavigate} from "react-router-dom";
import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Typography} from "@mui/material";
import {WarningAmberOutlined} from "@mui/icons-material";

export default function CancelConfirmDialog({
                                                open = false,
                                                onClose,
                                                onConfirm,
                                                title = "Xác nhận hủy và thoát?",
                                                description = "Mọi thay đổi và dữ liệu chưa được lưu sẽ bị mất.",
                                                warningNote = "Hành động này không thể hoàn tác. Bạn có chắc chắn muốn rời khỏi trang này?",
                                                cancelText = "Hủy bỏ và thoát",
                                                continueText = "Tiếp tục chỉnh sửa",
                                                to = -1
                                            }) {
    const navigate = useNavigate();

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        } else {
            navigate(to);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="cancel-confirm-title"
            aria-describedby="cancel-confirm-description"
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
                id="cancel-confirm-title"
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
                <WarningAmberOutlined sx={{color: "warning.main", fontSize: 24}}/>
                {title}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <DialogContentText
                    id="cancel-confirm-description"
                    sx={{
                        color: "text.secondary",
                        fontSize: "0.875rem",
                        lineHeight: 1.75,
                        mb: 1.5
                    }}
                >
                    {description}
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
                    {cancelText}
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
                    {continueText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
