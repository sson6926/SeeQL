import {useEffect, useState} from "react";
import {
    Box, Button, Dialog, DialogActions, DialogContent,
    DialogTitle, IconButton, InputAdornment, Stack, Typography
} from "@mui/material";
import {PersonAddOutlined, VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
import {z} from "zod";
import {FormInput} from "@ui/form/FormInput.jsx";
import {RoleCheckboxList} from "@ui/form/RoleCheckboxList.jsx";
import {DEFAULT_TEST_PASSWORD} from "@configs/auth/authConfig.js";

const createUserSchema = z.object({
    name: z.string().trim().min(1, "Họ và tên không được để trống"),
    email: z.string().trim().min(1, "Email không được để trống").email("Email không đúng định dạng"),
    password: z.string().min(1, "Mật khẩu không được để trống").min(8, "Mật khẩu tối thiểu 8 ký tự"),
    roleIds: z.array(z.number()).min(1, "Vui lòng chọn ít nhất một vai trò")
});

export const CreateUserDialog = ({
    open = false,
    onClose,
    onConfirm,
    availableRoles = [],
    loading = false
}) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState(DEFAULT_TEST_PASSWORD);
    const [showPassword, setShowPassword] = useState(false);
    const [selectedRoleIds, setSelectedRoleIds] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (open) {
            const roleList = Array.isArray(availableRoles) ? availableRoles : [];
            const defaultUserRole = roleList.find((r) => String(r.name).toUpperCase() === "USER");
            setSelectedRoleIds(defaultUserRole ? [defaultUserRole.id] : (roleList[0] ? [roleList[0].id] : []));
        }
    }, [open, availableRoles]);

    const handleClose = () => {
        setName("");
        setEmail("");
        setPassword(DEFAULT_TEST_PASSWORD);
        setSelectedRoleIds([]);
        setErrors({});
        setShowPassword(false);
        onClose?.();
    };

    const handleApplyTestPassword = () => {
        setPassword(DEFAULT_TEST_PASSWORD);
        setErrors((prev) => ({...prev, password: ""}));
    };

    const validate = () => {
        const result = createUserSchema.safeParse({
            name,
            email,
            password,
            roleIds: selectedRoleIds
        });

        if (!result.success) {
            const fieldErrors = {};
            result.error.issues.forEach((issue) => {
                const field = issue.path[0];
                if (!fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            });
            setErrors(fieldErrors);
            return false;
        }

        setErrors({});
        return true;
    };

    const handleConfirm = () => {
        if (!validate()) return;
        onConfirm?.({
            name: name.trim(),
            email: email.trim(),
            password: password.trim(),
            roleIds: selectedRoleIds
        });
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="create-user-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: (e) => {
                        e.preventDefault();
                        handleConfirm();
                    },
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 560,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider",
                        maxHeight: "calc(100vh - 64px)",
                        overflowY: "auto"
                    }
                }
            }}
        >
            <DialogTitle
                id="create-user-dialog-title"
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
                <PersonAddOutlined sx={{color: "primary.main", fontSize: 24}} />
                Tạo người dùng mới
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3, overflowY: "visible", overflow: "visible"}}>
                <Stack spacing={2.5}>
                    <FormInput
                        label="Họ và tên"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({...prev, name: ""}));
                        }}
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                        placeholder="Nguyễn Văn A"
                        fullWidth
                    />

                    <FormInput
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({...prev, email: ""}));
                        }}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        placeholder="nguyenvana@example.com"
                        fullWidth
                    />

                    <Box>
                        <FormInput
                            label="Mật khẩu khởi tạo"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (errors.password) setErrors((prev) => ({...prev, password: ""}));
                            }}
                            error={Boolean(errors.password)}
                            helperText={errors.password}
                            placeholder="Nhập mật khẩu..."
                            fullWidth
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                size="small"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                edge="end"
                                                aria-label="Ẩn hiện mật khẩu"
                                                sx={{color: "text.secondary"}}
                                            >
                                                {showPassword ? <VisibilityOffOutlined sx={{fontSize: 20}} /> : <VisibilityOutlined sx={{fontSize: 20}} />}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />

                        {!errors.password && (
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 1.25, lineHeight: 1.5}}>
                                Mật khẩu mặc định phục vụ kiểm thử. Người dùng có thể đổi sau.
                            </Typography>
                        )}

                        {password !== DEFAULT_TEST_PASSWORD && (
                            <Button
                                size="small"
                                variant="text"
                                type="button"
                                onClick={handleApplyTestPassword}
                                sx={{mt: 1, fontSize: "0.75rem", textTransform: "none", p: 0, minWidth: 0, color: "primary.main"}}
                            >
                                Đặt lại mật khẩu test ({DEFAULT_TEST_PASSWORD})
                            </Button>
                        )}
                    </Box>

                    <Box sx={{pt: 0.5}}>
                        <Typography variant="body2" sx={{fontWeight: 600, mb: 1.25, color: "text.primary"}}>
                            Vai trò áp dụng <Box component="span" sx={{color: "error.main"}}>*</Box>
                        </Typography>

                        <RoleCheckboxList
                            availableRoles={availableRoles}
                            selectedRoleIds={selectedRoleIds}
                            onChange={(nextIds) => {
                                setSelectedRoleIds(nextIds);
                                if (errors.roles) setErrors((prev) => ({...prev, roles: ""}));
                            }}
                            maxHeight={180}
                        />

                        {errors.roles && (
                            <Typography variant="caption" sx={{color: "error.main", mt: 0.5, display: "block"}}>
                                {errors.roles}
                            </Typography>
                        )}
                    </Box>
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={handleClose}
                    variant="text"
                    type="button"
                    disabled={loading}
                    sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, color: "text.secondary"}}
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, boxShadow: "none", px: 2.5}}
                >
                    {loading ? "Đang tạo..." : "Tạo tài khoản"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateUserDialog;
