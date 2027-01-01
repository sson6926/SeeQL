import {useState} from "react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField
} from "@mui/material";
import {SendOutlined} from "@mui/icons-material";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {sendAdminNotification} from "@services/notificationService.js";
import {ADMIN_BROADCAST_TYPES} from "@utils/notification/notificationRegistry.js";

const INITIAL_FORM = {
    audienceType: "ALL",
    roleName: "USER",
    userIdsText: "",
    contestId: "",
    type: "SYSTEM_ANNOUNCEMENT",
    title: "",
    message: "",
    targetType: "",
    targetId: "",
    targetRef: "",
    dedupKey: ""
};

export const AdminSendNotificationDialog = ({open, onClose}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const [form, setForm] = useState(INITIAL_FORM);
    const [validationError, setValidationError] = useState("");

    const sendMutation = useMutation({
        mutationFn: sendAdminNotification,
        onSuccess: (res) => {
            const delivered = res?.data?.deliveredCount ?? 0;
            const targeted = res?.data?.targetedUsers ?? 0;
            showSuccess(`Đã gửi thông báo thành công tới ${delivered}/${targeted} người dùng.`);
            queryClient.invalidateQueries({queryKey: ["notifications"]});
            setForm(INITIAL_FORM);
            setValidationError("");
            onClose();
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể gửi thông báo!");
        }
    });

    const handleChange = (field) => (event) => {
        setValidationError("");
        setForm((prev) => ({...prev, [field]: event.target.value}));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!form.title.trim() || !form.message.trim()) {
            setValidationError("Vui lòng nhập đầy đủ tiêu đề và nội dung thông báo.");
            return;
        }

        const payload = {
            audienceType: form.audienceType,
            type: form.type,
            title: form.title.trim(),
            message: form.message.trim(),
            dedupKey: form.dedupKey.trim() || null
        };

        if (form.audienceType === "ROLE") {
            payload.roleName = form.roleName;
        } else if (form.audienceType === "USERS") {
            const ids = form.userIdsText
                .split(/[\s,;]+/)
                .map((v) => Number(v.trim()))
                .filter((n) => Number.isInteger(n) && n > 0);
            if (ids.length === 0) {
                setValidationError("Vui lòng nhập ít nhất một User ID hợp lệ (phân cách bằng dấu phẩy).");
                return;
            }
            payload.userIds = ids;
        } else if (form.audienceType === "CONTEST_PARTICIPANTS") {
            const contestId = Number(form.contestId);
            if (!Number.isInteger(contestId) || contestId <= 0) {
                setValidationError("Vui lòng nhập Contest ID hợp lệ.");
                return;
            }
            payload.contestId = contestId;
        }

        if (form.targetType) {
            payload.targetType = form.targetType;
            if (form.targetId.trim()) {
                const parsedId = Number(form.targetId);
                if (Number.isInteger(parsedId) && parsedId > 0) {
                    payload.targetId = parsedId;
                }
            }
            if (form.targetRef.trim()) {
                payload.targetRef = form.targetRef.trim();
            }
        }

        sendMutation.mutate(payload);
    };

    return (
        <Dialog open={open} onClose={sendMutation.isPending ? undefined : onClose} fullWidth maxWidth="sm">
            <Box component="form" onSubmit={handleSubmit}>
                <DialogTitle sx={{fontWeight: 700}}>Gửi thông báo tới người dùng</DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={2}>
                        {validationError && <Alert severity="error">{validationError}</Alert>}

                        <FormControl fullWidth size="small">
                            <InputLabel>Đối tượng nhận</InputLabel>
                            <Select
                                label="Đối tượng nhận"
                                value={form.audienceType}
                                onChange={handleChange("audienceType")}
                            >
                                <MenuItem value="ALL">Tất cả người dùng đang hoạt động</MenuItem>
                                <MenuItem value="ROLE">Theo vai trò (Role)</MenuItem>
                                <MenuItem value="USERS">Theo danh sách User ID</MenuItem>
                                <MenuItem value="CONTEST_PARTICIPANTS">Thí sinh của một kỳ thi</MenuItem>
                            </Select>
                        </FormControl>

                        {form.audienceType === "ROLE" && (
                            <FormControl fullWidth size="small">
                                <InputLabel>Vai trò</InputLabel>
                                <Select label="Vai trò" value={form.roleName} onChange={handleChange("roleName")}>
                                    <MenuItem value="USER">Học viên (USER)</MenuItem>
                                    <MenuItem value="TEACHER">Giảng viên (TEACHER)</MenuItem>
                                    <MenuItem value="ADMIN">Quản trị viên (ADMIN)</MenuItem>
                                </Select>
                            </FormControl>
                        )}

                        {form.audienceType === "USERS" && (
                            <TextField
                                size="small"
                                label="Danh sách User ID"
                                placeholder="Ví dụ: 1, 2, 15"
                                value={form.userIdsText}
                                onChange={handleChange("userIdsText")}
                                helperText="Nhập các User ID cách nhau bằng dấu phẩy hoặc khoảng trắng"
                            />
                        )}

                        {form.audienceType === "CONTEST_PARTICIPANTS" && (
                            <TextField
                                size="small"
                                type="number"
                                label="Contest ID"
                                placeholder="Nhập ID kỳ thi"
                                value={form.contestId}
                                onChange={handleChange("contestId")}
                            />
                        )}

                        <FormControl fullWidth size="small">
                            <InputLabel>Loại thông báo</InputLabel>
                            <Select label="Loại thông báo" value={form.type} onChange={handleChange("type")}>
                                {ADMIN_BROADCAST_TYPES.map((item) => (
                                    <MenuItem key={item.value} value={item.value}>
                                        {item.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <TextField
                            size="small"
                            required
                            label="Tiêu đề"
                            value={form.title}
                            onChange={handleChange("title")}
                            inputProps={{maxLength: 255}}
                        />

                        <TextField
                            size="small"
                            required
                            multiline
                            minRows={3}
                            maxRows={6}
                            label="Nội dung thông báo"
                            value={form.message}
                            onChange={handleChange("message")}
                            inputProps={{maxLength: 4000}}
                        />

                        <Stack direction={{xs: "column", sm: "row"}} spacing={1.5}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Liên kết đối tượng (tùy chọn)</InputLabel>
                                <Select
                                    label="Liên kết đối tượng (tùy chọn)"
                                    value={form.targetType}
                                    onChange={handleChange("targetType")}
                                >
                                    <MenuItem value="">Không gắn liên kết</MenuItem>
                                    <MenuItem value="CONTEST">Kỳ thi</MenuItem>
                                    <MenuItem value="PROBLEM">Bài tập</MenuItem>
                                    <MenuItem value="PLAYGROUND_USAGE">Hạn mức Playground</MenuItem>
                                </Select>
                            </FormControl>

                            {(form.targetType === "CONTEST" || form.targetType === "PROBLEM") && (
                                <TextField
                                    size="small"
                                    fullWidth
                                    label="Slug hoặc ID đối tượng"
                                    placeholder="vd: sql-challenge"
                                    value={form.targetRef}
                                    onChange={handleChange("targetRef")}
                                />
                            )}
                        </Stack>

                        <TextField
                            size="small"
                            label="Mã chống gửi trùng (dedupKey - tùy chọn)"
                            placeholder="vd: MAINT:2027-01-05"
                            value={form.dedupKey}
                            onChange={handleChange("dedupKey")}
                            helperText="Nếu đặt cùng mã, hệ thống sẽ tự bỏ qua người dùng đã nhận thông báo này."
                        />
                    </Stack>
                </DialogContent>
                <DialogActions sx={{px: 3, py: 2}}>
                    <Button onClick={onClose} disabled={sendMutation.isPending} sx={{textTransform: "none"}}>
                        Hủy
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={sendMutation.isPending}
                        startIcon={<SendOutlined sx={{fontSize: 16}} />}
                        sx={{textTransform: "none", fontWeight: 700, boxShadow: "none"}}
                    >
                        {sendMutation.isPending ? "Đang gửi..." : "Gửi thông báo"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};
