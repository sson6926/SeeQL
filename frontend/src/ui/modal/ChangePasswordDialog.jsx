import {useEffect, useState} from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    InputAdornment,
    Stack
} from "@mui/material";
import {
    LockResetOutlined,
    VisibilityOffOutlined,
    VisibilityOutlined
} from "@mui/icons-material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {FormInput} from "@ui/form/FormInput.jsx";
import {changePasswordSchema} from "@pages/user/ProfilePage/changePasswordSchema.js";

export const ChangePasswordDialog = ({
    open = false,
    onClose,
    onConfirm,
    loading = false
}) => {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        }
    });

    useEffect(() => {
        if (open) {
            reset({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
            setShowCurrentPassword(false);
            setShowNewPassword(false);
            setShowConfirmPassword(false);
        }
    }, [open, reset]);

    const handleFormSubmit = (data) => {
        if (onConfirm) {
            onConfirm({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword
            });
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            aria-labelledby="change-password-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 540,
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
                id="change-password-dialog-title"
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
                <LockResetOutlined sx={{color: "primary.main", fontSize: 24}} />
                Đổi mật khẩu
            </DialogTitle>

            <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
                <DialogContent sx={{p: 0, mb: 3}}>
                    <Stack spacing={2} sx={{mt: 1}}>
                        <FormInput
                            label="Mật khẩu hiện tại"
                            required
                            type={showCurrentPassword ? "text" : "password"}
                            placeholder="Nhập mật khẩu hiện tại..."
                            disabled={loading}
                            error={Boolean(errors.currentPassword)}
                            helperText={errors.currentPassword?.message}
                            endIcon={
                                <IconButton
                                    size="small"
                                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                                    edge="end"
                                    aria-label="Ẩn/hiện mật khẩu hiện tại"
                                >
                                    {showCurrentPassword ? (
                                        <VisibilityOffOutlined fontSize="small" />
                                    ) : (
                                        <VisibilityOutlined fontSize="small" />
                                    )}
                                </IconButton>
                            }
                            {...register("currentPassword")}
                        />

                        <FormInput
                            label="Mật khẩu mới"
                            required
                            type={showNewPassword ? "text" : "password"}
                            placeholder="Nhập mật khẩu mới..."
                            disabled={loading}
                            error={Boolean(errors.newPassword)}
                            helperText={errors.newPassword?.message}
                            endIcon={
                                <IconButton
                                    size="small"
                                    onClick={() => setShowNewPassword((prev) => !prev)}
                                    edge="end"
                                    aria-label="Ẩn/hiện mật khẩu mới"
                                >
                                    {showNewPassword ? (
                                        <VisibilityOffOutlined fontSize="small" />
                                    ) : (
                                        <VisibilityOutlined fontSize="small" />
                                    )}
                                </IconButton>
                            }
                            {...register("newPassword")}
                        />

                        <FormInput
                            label="Xác nhận mật khẩu mới"
                            required
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Nhập lại mật khẩu mới..."
                            disabled={loading}
                            error={Boolean(errors.confirmPassword)}
                            helperText={errors.confirmPassword?.message}
                            endIcon={
                                <IconButton
                                    size="small"
                                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                                    edge="end"
                                    aria-label="Ẩn/hiện xác nhận mật khẩu mới"
                                >
                                    {showConfirmPassword ? (
                                        <VisibilityOffOutlined fontSize="small" />
                                    ) : (
                                        <VisibilityOutlined fontSize="small" />
                                    )}
                                </IconButton>
                            }
                            {...register("confirmPassword")}
                        />
                    </Stack>
                </DialogContent>

                <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                    <Button
                        onClick={onClose}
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
                        {loading ? "Đang xử lý..." : "Đổi mật khẩu"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default ChangePasswordDialog;
