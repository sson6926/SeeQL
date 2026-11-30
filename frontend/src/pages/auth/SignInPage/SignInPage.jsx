import {Box, Button, Card, Link, TextField, Typography} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {useSignIn} from "@pages/auth/SignInPage/useSignIn.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const SignInPage = () => {
    useDocumentTitle("Đăng nhập");

    const {
        register,
        handleSubmit,
        handleSignInSubmit,
        errors,
        loading,
    } = useSignIn();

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
                <Typography variant="h5" sx={{textAlign: "center", fontWeight: "600", mb: 3}}>
                    Đăng nhập
                </Typography>

                <Box component="form" onSubmit={handleSubmit(handleSignInSubmit)}>
                    <TextField
                        variant="standard"
                        fullWidth
                        label="Email"
                        disabled={loading}
                        autoFocus
                        autoComplete="email"
                        margin="normal"
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        {...register("email")}
                    />

                    <TextField
                        variant="standard"
                        fullWidth
                        label="Mật khẩu"
                        type="password"
                        disabled={loading}
                        autoComplete="current-password"
                        margin="normal"
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        {...register("password")}
                    />

                    <Box sx={{textAlign: "right", mt: 1, mb: 4}}>
                        <Link
                            component={RouterLink}
                            to={AUTH_PATHS.FORGOT_PASSWORD}
                            underline="none"
                            sx={{fontSize: 14, color: "primary.main", "&:hover": {textDecoration: "underline"}}}
                        >
                            Quên mật khẩu?
                        </Link>
                    </Box>

                    <Box sx={{display: "flex", justifyContent: "center", mb: 4}}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={loading}
                            sx={{width: "200px", paddingY: "5px"}}
                        >
                            Đăng nhập
                        </Button>
                    </Box>
                </Box>

                <Box sx={{textAlign: "center"}}>
                    <Typography component="span" variant="body2" sx={{color: "text.secondary", marginInlineEnd: 1.5}}>
                        Chưa có tài khoản?
                    </Typography>

                    <Link
                        component={RouterLink}
                        to={AUTH_PATHS.SIGN_UP}
                        underline="none"
                        sx={{fontSize: 14, color: "primary.main", "&:hover": {textDecoration: "underline"}}}
                    >
                        Đăng ký
                    </Link>
                </Box>
            </Card>
        </Box>
    );
};