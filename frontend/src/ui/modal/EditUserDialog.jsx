import {useEffect, useState} from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack
} from "@mui/material";
import {EditOutlined} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";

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
        const newErrors = {};
        if (!name.trim()) {
            newErrors.name = "Họ và tên không được để trống";
        }
        if (!email.trim()) {
            newErrors.email = "Email không được để trống";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Email không hợp lệ";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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
                <Stack spacing={2} sx={{mt: 1}}>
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
