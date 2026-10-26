import { useState } from "react";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography} from "@mui/material";
import {LockOutlined} from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import { FormInput } from "@ui/form/FormInput.jsx";
import { registerContest } from "@services/contestService.js";

export const RegisterContestDialog = ({ open = false, contest = null, onClose, onSuccess }) => {
    const { enqueueSnackbar } = useSnackbar();
    const queryClient = useQueryClient();
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const mutation = useMutation({
        mutationFn: (pwd) => registerContest(contest?.id, pwd),
        onSuccess: () => {
            enqueueSnackbar("Đăng ký kỳ thi thành công!", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
            queryClient.invalidateQueries({queryKey: ["contestParticipants"]});
            queryClient.invalidateQueries({queryKey: ["contestProblems"]});
            setPassword("");
            setError("");
            onSuccess?.();
            onClose?.();
        },
        onError: (err) => {
            const rawMsg = err?.response?.data?.message || "";
            const isDisq = err?.response?.data?.errorCode === "PARTICIPANT_ALREADY_DISQUALIFIED" || rawMsg.toLowerCase().includes("disqualified");
            const msg = isDisq
                ? "Bạn đã bị hủy quyền thi trong kỳ thi này."
                : (rawMsg || "Mật khẩu không chính xác. Vui lòng thử lại.");
            setError(msg);
            enqueueSnackbar(msg, {variant: "error"});
        }
    });

    const handleClose = () => {
        setPassword("");
        setError("");
        onClose?.();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!password.trim()) {
            setError("Vui lòng nhập mật khẩu phòng thi");
            return;
        }
        mutation.mutate(password.trim());
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit,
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
                <LockOutlined sx={{color: "primary.main", fontSize: 24}} />
                Đăng ký kỳ thi kín
            </DialogTitle>

            <DialogContent sx={{ p: 0, mb: 3 }}>
                <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                    Kỳ thi <b>{contest?.title}</b> là kỳ thi kín. Vui lòng nhập mật khẩu do giảng viên hoặc ban tổ chức cung cấp để tham gia.
                </Typography>
                <FormInput
                    label="Mật khẩu phòng thi"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                    }}
                    error={Boolean(error)}
                    helperText={error}
                    placeholder="Nhập mật khẩu..."
                    autoFocus
                    fullWidth
                />
            </DialogContent>

            <DialogActions sx={{ p: 0, justifyContent: "flex-end", gap: 1.25 }}>
                <Button
                    onClick={handleClose}
                    variant="text"
                    type="button"
                    disabled={mutation.isPending}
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
                    disabled={mutation.isPending}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {mutation.isPending ? "Đang xác thực..." : "Xác nhận đăng ký"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
