import {useEffect, useState} from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack} from "@mui/material";
import {EditOutlined} from "@mui/icons-material";
import {z} from "zod";
import {FormInput} from "@ui/form/FormInput.jsx";

const editUserSchema = z.object({
    name: z.string().trim().min(1, "Họ và tên không được để trống"),
    email: z.string().trim().min(1, "Email không được để trống").email("Email không hợp lệ")
});

export const EditUserDialog = ({
    open = false,
    onClose,
    onConfirm,
    user = null,
    loading = false
}) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (user) {
            setName(user.name || "");
            setEmail(user.email || "");
            setErrors({});
        }
    }, [user, open]);

    const validate = () => {
        const result = editUserSchema.safeParse({name, email});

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
        if (onConfirm && user) {
            onConfirm(user.id, {
                name: name.trim(),
                email: email.trim()
            });
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="edit-user-dialog-title"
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
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle
                id="edit-user-dialog-title"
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
                <EditOutlined sx={{color: "primary.main", fontSize: 24}} />
                Chỉnh sửa thông tin người dùng
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <Stack spacing={3} sx={{mt: 1}}>
                    <FormInput
                        label="Họ và tên"
                        required
                        placeholder="Nhập họ và tên người dùng..."
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                                setErrors((prev) => ({...prev, name: null}));
                            }
                        }}
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                        autoFocus
                    />

                    <FormInput
                        label="Địa chỉ email"
                        required
                        type="email"
                        placeholder="example@domain.com"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                                setErrors((prev) => ({...prev, email: null}));
                            }
                        }}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                    />
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={onClose}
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
                    {loading ? "Đang lưu..." : "Lưu thay đổi"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default EditUserDialog;
