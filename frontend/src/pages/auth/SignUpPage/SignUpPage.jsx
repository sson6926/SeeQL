import {Box, Button, Card, Link, MenuItem, TextField, Typography} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {useSignUp} from "@pages/auth/SignUpPage/useSignUp.js";

export const SignUpPage = () => {
    const {
        register,
        handleSubmit,
        handleSignUpSubmit,
        errors,
        loading,
    } = useSignUp();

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
                    Đăng ký tài khoản
                </Typography>

                <Box component="form" onSubmit={handleSubmit(handleSignUpSubmit)}>
                    <Box sx={{display: "flex", gap: 2}}>
                        <TextField
                            autoFocus
                            variant="standard"
                            fullWidth
                            label="Họ"
                            disabled={loading}
                            margin="normal"
                            error={!!errors.lastName}
                            helperText={errors.lastName?.message}
                            {...register("lastName")}
                        />

                        <TextField
                            variant="standard"
                            fullWidth
                            label="Tên"
                            disabled={loading}
                            margin="normal"
                            error={!!errors.firstName}
                            helperText={errors.firstName?.message}
                            {...register("firstName")}
                        />
                    </Box>

                    <TextField
                        variant="standard"
                        fullWidth
                        label="Email"
                        disabled={loading}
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
                        autoComplete="new-password"
                        margin="normal"
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        {...register("password")}
                    />

                    <TextField
                        select
                        variant="standard"
                        fullWidth
                        label="Vai trò mong muốn"
                        disabled={loading}
                        margin="normal"
                        defaultValue=""
                        error={!!errors.role}
                        helperText={errors.role?.message}
                        {...register("role")}
                    >
                        <MenuItem value="" disabled sx={{display: "none"}}>
                            Chọn vai trò...
                        </MenuItem>
                        <MenuItem value="USER">Học viên</MenuItem>
                        <MenuItem value="TEACHER">Giảng viên</MenuItem>
                    </TextField>

                    <Box sx={{display: "flex", justifyContent: "center", mt: 4, mb: 3}}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={loading}
                            sx={{width: "200px", paddingY: "5px"}}
                        >
                            Đăng ký
                        </Button>
                    </Box>
                </Box>

                <Box sx={{textAlign: "center"}}>
                    <Typography component="span" variant="body2" sx={{color: "text.secondary", marginInlineEnd: 1}}>
                        Đã có tài khoản?
                    </Typography>

                    <Link
                        component={RouterLink}
                        to={AUTH_PATHS.SIGN_IN}
                        underline="none"
                        sx={{fontSize: 14, color: "primary.main", "&:hover": {textDecoration: "underline"}}}
                    >
                        Đăng nhập
                    </Link>
                </Box>
            </Card>
        </Box>
    );
};
