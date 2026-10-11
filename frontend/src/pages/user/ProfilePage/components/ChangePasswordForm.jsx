import {useState} from "react";
import {Box, Button, IconButton, Stack} from "@mui/material";
import {VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {FormInput} from "@ui/form/FormInput.jsx";
import {changePasswordSchema} from "../changePasswordSchema.js";

export const ChangePasswordForm = ({onConfirm, onCancel, loading = false}) => {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        }
    });

    const handleFormSubmit = (data) => {
        if (onConfirm) {
            onConfirm({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword
            });
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{mt: 2.5}}>
            <Stack spacing={3} sx={{mx: "auto"}}>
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

                <Box sx={{display: "flex", justifyContent: "end", gap: 1.5, pt: 1}}>
                    {onCancel && (
                        <Button
                            variant="contained"
                            onClick={onCancel}
                            disabled={loading}
                            sx={(theme) => ({
                                textTransform: "none",
                                fontWeight: 600,
                                boxShadow: "none",
                                backgroundColor:
                                    theme.palette.mode === "dark"
                                        ? "rgba(255, 255, 255, 0.08)"
                                        : "rgba(0, 0, 0, 0.06)",
                                color: "text.primary",
                                "&:hover": {
                                    backgroundColor:
                                        theme.palette.mode === "dark"
                                            ? "rgba(255, 255, 255, 0.14)"
                                            : "rgba(0, 0, 0, 0.1)",
                                    boxShadow: "none"
                                }
                            })}
                        >
                            Hủy
                        </Button>
                    )}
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
                        {loading ? "Đang xử lý..." : "Lưu mật khẩu mới"}
                    </Button>
                </Box>
            </Stack>
        </Box>
    );
};

export default ChangePasswordForm;
