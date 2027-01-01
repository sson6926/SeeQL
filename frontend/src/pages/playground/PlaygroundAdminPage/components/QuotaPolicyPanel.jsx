import {useState} from "react";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    FormControlLabel,
    Grid,
    MenuItem,
    Stack,
    Switch,
    TextField,
    Typography
} from "@mui/material";
import {SaveOutlined} from "@mui/icons-material";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {
    getPlaygroundAdminQuotaPolicy,
    updatePlaygroundAdminQuotaPolicy
} from "@services/playgroundService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const TIMEZONE_OPTIONS = [
    {value: "Asia/Ho_Chi_Minh", label: "Asia/Ho_Chi_Minh (UTC+7)"},
    {value: "UTC", label: "UTC"}
];

const toFormState = (policy) => ({
    enabled: Boolean(policy.enabled),
    enforcementMode: policy.enforcementMode || "soft",
    monthlyLimitHours: String(Math.round((policy.defaultMonthlyLimitSec || 43200) / 3600 * 100) / 100),
    minSessionMinutes: String(Math.round((policy.minSessionSec || 300) / 60)),
    idleTimeoutMinutes: String(Math.round((policy.idleTimeoutSec || 0) / 60)),
    disconnectGraceMinutes: String(Math.round((policy.disconnectGraceSec || 0) / 60)),
    exemptRolesText: (policy.exemptRoles || []).join(", "),
    timezone: policy.timezone || "Asia/Ho_Chi_Minh"
});

export const QuotaPolicyPanel = ({isOffline}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const [draft, setDraft] = useState(null);
    const [saving, setSaving] = useState(false);

    const {data: policy, isPending, isError} = useQuery({
        queryKey: ["playground-admin-quota-policy"],
        queryFn: getPlaygroundAdminQuotaPolicy,
        staleTime: 10000
    });

    const form = draft ?? (policy ? toFormState(policy) : null);
    const updateField = (patch) => {
        setDraft((prev) => ({...(prev ?? (policy ? toFormState(policy) : {})), ...patch}));
    };

    if (isPending || (!form && !isError)) {
        return (
            <Box sx={{py: 6, display: "flex", justifyContent: "center"}}>
                <CircularProgress size={28} />
            </Box>
        );
    }

    if (isError || !form) {
        return (
            <Box sx={{p: 2.5}}>
                <Alert severity="error">Không thể tải cấu hình hạn mức Playground.</Alert>
            </Box>
        );
    }

    const handleSave = async (event) => {
        event.preventDefault();
        const monthlyHours = Number(form.monthlyLimitHours);
        const minMinutes = Number(form.minSessionMinutes);
        const idleMinutes = Number(form.idleTimeoutMinutes);
        const disconnectMinutes = Number(form.disconnectGraceMinutes);

        if (!Number.isFinite(monthlyHours) || monthlyHours <= 0) {
            showError("Hạn mức tháng (giờ) phải lớn hơn 0.");
            return;
        }
        if (!Number.isFinite(minMinutes) || minMinutes < 5) {
            showError("Thời lượng phiên tối thiểu phải từ 5 phút trở lên.");
            return;
        }
        if (!Number.isFinite(idleMinutes) || idleMinutes < 0) {
            showError("Idle timeout phải là 0 (tắt) hoặc số phút hợp lệ.");
            return;
        }
        if (!Number.isFinite(disconnectMinutes) || disconnectMinutes < 0) {
            showError("Disconnect grace phải là 0 (tắt) hoặc số phút hợp lệ.");
            return;
        }

        const exemptRoles = form.exemptRolesText
            .split(",")
            .map((item) => item.trim().toLowerCase())
            .filter(Boolean);

        setSaving(true);
        try {
            await updatePlaygroundAdminQuotaPolicy({
                enabled: form.enabled,
                enforcementMode: form.enforcementMode,
                defaultMonthlyLimitSec: Math.round(monthlyHours * 3600),
                minSessionSec: Math.round(minMinutes * 60),
                idleTimeoutSec: Math.round(idleMinutes * 60),
                disconnectGraceSec: Math.round(disconnectMinutes * 60),
                exemptRoles,
                timezone: form.timezone
            });
            setDraft(null);
            queryClient.invalidateQueries({queryKey: ["playground-admin-quota-policy"]});
            queryClient.invalidateQueries({queryKey: ["playground-admin-audit"]});
            queryClient.invalidateQueries({queryKey: ["playground-defaults"]});
            showSuccess("Đã lưu cấu hình hạn mức Playground.");
        } catch (err) {
            const detail = err.response?.data?.detail;
            showError(typeof detail === "string" ? detail : "Không thể lưu cấu hình hạn mức.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box component="form" onSubmit={handleSave} sx={{p: 2.5}}>
            <Stack spacing={2.5}>
                <Stack
                    direction={{xs: "column", sm: "row"}}
                    spacing={1.5}
                    sx={{alignItems: {xs: "flex-start", sm: "center"}, justifyContent: "space-between"}}
                >
                    <Box>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Chính sách hạn mức thời gian Playground
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Kiểm soát tổng thời gian sử dụng mỗi tháng và tự dừng phiên bỏ quên để chia sẻ tài nguyên công bằng.
                        </Typography>
                    </Box>
                    <FormControlLabel
                        control={
                            <Switch
                                checked={form.enabled}
                                onChange={(e) => updateField({enabled: e.target.checked})}
                                disabled={isOffline || saving}
                            />
                        }
                        label={form.enabled ? "Đang bật" : "Đang tắt"}
                    />
                </Stack>

                <Alert severity={form.enforcementMode === "hard" ? "warning" : "info"} sx={{borderRadius: 1.5}}>
                    {form.enforcementMode === "hard"
                        ? "Chế độ Giới hạn (Hard): Chặn tạo phiên mới khi hết hạn mức tháng và tự cắt TTL phiên cuối theo thời gian còn lại. Nếu MySQL gặp sự cố sẽ từ chối tạo phiên (fail-closed)."
                        : "Chế độ Theo dõi (Soft): Ghi nhận và hiển thị thời gian sử dụng của từng người dùng nhưng chưa chặn tạo phiên. Phù hợp trong 1–2 tuần đầu thu thập số liệu."}
                </Alert>

                <Grid container spacing={2}>
                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Chế độ áp dụng"
                            value={form.enforcementMode}
                            onChange={(e) => updateField({enforcementMode: e.target.value})}
                            disabled={isOffline || saving || !form.enabled}
                        >
                            <MenuItem value="soft">Theo dõi (Soft — không chặn)</MenuItem>
                            <MenuItem value="hard">Giới hạn (Hard — chặn khi hết)</MenuItem>
                        </TextField>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            fullWidth
                            size="small"
                            type="number"
                            label="Hạn mức mặc định / tháng (giờ)"
                            value={form.monthlyLimitHours}
                            onChange={(e) => updateField({monthlyLimitHours: e.target.value})}
                            slotProps={{htmlInput: {min: 0.5, max: 744, step: 0.5}}}
                            helperText="Mặc định 12 giờ/tháng (~24 phút/ngày)"
                            disabled={isOffline || saving || !form.enabled}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            fullWidth
                            size="small"
                            type="number"
                            label="Phiên tối thiểu (phút)"
                            value={form.minSessionMinutes}
                            onChange={(e) => updateField({minSessionMinutes: e.target.value})}
                            slotProps={{htmlInput: {min: 5, max: 60, step: 1}}}
                            helperText="Còn dưới ngưỡng này sẽ báo hết hạn mức"
                            disabled={isOffline || saving || !form.enabled}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            fullWidth
                            size="small"
                            type="number"
                            label="Idle timeout (phút)"
                            value={form.idleTimeoutMinutes}
                            onChange={(e) => updateField({idleTimeoutMinutes: e.target.value})}
                            slotProps={{htmlInput: {min: 0, max: 240, step: 1}}}
                            helperText="0 để tắt; tối thiểu 3 phút. Cảnh báo trước 2 phút."
                            disabled={isOffline || saving || !form.enabled}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            fullWidth
                            size="small"
                            type="number"
                            label="Disconnect grace (phút)"
                            value={form.disconnectGraceMinutes}
                            onChange={(e) => updateField({disconnectGraceMinutes: e.target.value})}
                            slotProps={{htmlInput: {min: 0, max: 60, step: 1}}}
                            helperText="0 để tắt; thời gian chờ sau khi đóng tất cả tab"
                            disabled={isOffline || saving || !form.enabled}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 4}}>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Múi giờ chu kỳ tháng"
                            value={form.timezone}
                            onChange={(e) => updateField({timezone: e.target.value})}
                            disabled={isOffline || saving || !form.enabled}
                        >
                            {TIMEZONE_OPTIONS.map((opt) => (
                                <MenuItem key={opt.value} value={opt.value}>
                                    {opt.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid size={{xs: 12}}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Vai trò miễn giới hạn (phân cách bằng dấu phẩy)"
                            value={form.exemptRolesText}
                            onChange={(e) => updateField({exemptRolesText: e.target.value})}
                            placeholder="admin, teacher"
                            helperText="Các vai trò này không bị chặn khi hết hạn mức tháng"
                            disabled={isOffline || saving || !form.enabled}
                        />
                    </Grid>
                </Grid>

                <Stack
                    direction={{xs: "column", sm: "row"}}
                    spacing={1.5}
                    sx={{alignItems: {xs: "flex-start", sm: "center"}, justifyContent: "space-between"}}
                >
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {policy?.updatedAt
                            ? `Cập nhật lần cuối: ${formatDateTime(policy.updatedAt)}`
                            : "Đang dùng cấu hình mặc định"}
                    </Typography>

                    <Button
                        type="submit"
                        variant="contained"
                        size="small"
                        startIcon={<SaveOutlined sx={{fontSize: 17}} />}
                        disabled={isOffline || saving}
                    >
                        {saving ? "Đang lưu…" : "Lưu chính sách hạn mức"}
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};
