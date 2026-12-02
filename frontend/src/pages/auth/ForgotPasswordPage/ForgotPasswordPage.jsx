import {Box, Button, Card, Link, TextField, Typography} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {useForgotPassword} from "@pages/auth/ForgotPasswordPage/useForgotPassword.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const ForgotPasswordPage = () => {
    useDocumentTitle("Quên mật khẩu");

    const {
        step,
        isCodeSent,
        email,
        cooldown,
        isSendDisabled,
        loading,
        verifyForm,
        resetForm,
        handleSendCodeSubmit,
        handleResendCode,
        handleVerifyCodeSubmit,
        handleResetPassword,
    } = useForgotPassword();

    return (
        <Box sx={{width: "100%", maxWidth: 450, px: 3}}>
            <Card
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    boxShadow: (theme) =>
                        theme.palette.mode === "dark"
                            ? "0 8px 32px rgba(0, 0, 0, 0.4)"
                            : "0 8px 32px rgba(0, 0, 0, 0.05)",
                }}
            >
                {step === 1 ? (
                    <Box component="form" onSubmit={!isCodeSent ? handleSendCodeSubmit : verifyForm.handleSubmit(handleVerifyCodeSubmit)}>
                        <Typography variant="h5" sx={{textAlign: "center", fontWeight: "600", mb: 2}}>
                            Quên mật khẩu?
                        </Typography>

                        <Typography variant="body2" sx={{color: "text.secondary", textAlign: "center", mb: 3}}>
                            {!isCodeSent
                                ? "Nhập email của bạn để nhận mã xác thực thiết lập lại mật khẩu."
                                : "Mã xác thực đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư."}
                        </Typography>

                        <TextField
                            autoFocus={!isCodeSent}
                            variant="standard"
                            fullWidth
                            label="Email"
                            disabled={loading}
                            autoComplete="email"
                            margin="normal"
                            error={!!verifyForm.formState.errors.email}
                            helperText={verifyForm.formState.errors.email?.message}
                            {...verifyForm.register("email")}
                        />

                        {isCodeSent && (
                            <>
                                <TextField
                                    autoFocus
                                    variant="standard"
                                    fullWidth
                                    label="Mã xác thực"
                                    disabled={loading}
                                    margin="normal"
                                    error={!!verifyForm.formState.errors.code}
                                    helperText={verifyForm.formState.errors.code?.message}
                                    {...verifyForm.register("code")}
                                />

                                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2, mb: 1}}>
                                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                                        Chưa nhận được mã?
                                    </Typography>
                                    <Button
                                        variant="text"
                                        size="small"
                                        disabled={cooldown > 0 || loading}
                                        onClick={handleResendCode}
                                        sx={{fontSize: 13, textTransform: "none"}}
                                    >
                                        {cooldown > 0 ? `Gửi lại mã (${cooldown}s)` : "Gửi lại mã"}
                                    </Button>
                                </Box>
                            </>
                        )}

                        <Box sx={{display: "flex", justifyContent: "center", mt: 4, mb: 3}}>
                            {!isCodeSent ? (
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={isSendDisabled}
                                    sx={{width: "200px", paddingY: "5px"}}
                                >
                                    {cooldown > 0 ? `Gửi mã (${cooldown}s)` : "Gửi mã xác thực"}
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={loading}
                                    sx={{width: "200px", paddingY: "5px"}}
                                >
                                    Xác nhận mã
                                </Button>
                            )}
                        </Box>
                    </Box>
                ) : (
                    <Box component="form" onSubmit={resetForm.handleSubmit(handleResetPassword)}>
                        <Typography variant="h5" sx={{textAlign: "center", fontWeight: "600", mb: 2}}>
                            Đặt mật khẩu mới
                        </Typography>

                        <Typography variant="body2" sx={{color: "text.secondary", textAlign: "center", mb: 3}}>
                            Nhập mật khẩu mới cho tài khoản:<br/>
                            <strong>{email}</strong>
                        </Typography>

                        <TextField
                            autoFocus
                            variant="standard"
                            fullWidth
                            label="Mật khẩu mới"
                            type="password"
                            disabled={loading}
                            autoComplete="new-password"
                            margin="normal"
                            error={!!resetForm.formState.errors.password}
                            helperText={resetForm.formState.errors.password?.message}
                            {...resetForm.register("password")}
                        />

                        <TextField
                            variant="standard"
                            fullWidth
                            label="Xác nhận mật khẩu mới"
                            type="password"
                            disabled={loading}
                            autoComplete="new-password"
                            margin="normal"
                            error={!!resetForm.formState.errors.confirmPassword}
                            helperText={resetForm.formState.errors.confirmPassword?.message}
                            {...resetForm.register("confirmPassword")}
                        />

                        <Box sx={{display: "flex", justifyContent: "center", mt: 4, mb: 3}}>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading}
                                sx={{width: "200px", paddingY: "5px"}}
                            >
                                Lưu mật khẩu mới
                            </Button>
                        </Box>
                    </Box>
                )}

                <Box sx={{textAlign: "center"}}>
                    <Link
                        component={RouterLink}
                        to={AUTH_PATHS.SIGN_IN}
                        underline="none"
                        sx={{fontSize: 14, color: "primary.main", "&:hover": {textDecoration: "underline"}}}
                    >
                        Quay lại đăng nhập
                    </Link>
                </Box>
            </Card>
        </Box>
    );
};
