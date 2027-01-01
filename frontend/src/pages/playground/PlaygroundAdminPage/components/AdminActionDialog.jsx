import {useState} from "react";
import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    MenuItem,
    Stack,
    Switch,
    TextField,
    Typography
} from "@mui/material";
import {
    PLAYGROUND_ADMIN_ACTIONS,
    PLAYGROUND_ADMIN_FIELD_DEFS,
    PLAYGROUND_FALLBACK_ENGINE,
    PLAYGROUND_SESSION_STATUS
} from "@constants/playgroundConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {
    extendPlaygroundAdminSession,
    updatePlaygroundAdminSettings
} from "@services/playgroundService.js";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";

export const AdminActionDialog = ({
    action,
    row,
    defaultSettings,
    engines,
    defaultEngine,
    onClose
}) => {
    const engineList = engines?.length ? engines : [PLAYGROUND_FALLBACK_ENGINE];
    const [engineId, setEngineId] = useState(defaultEngine || engineList[0].id);
    const activeEngine = engineList.find((item) => item.id === engineId) || engineList[0];
    const buildDraft = (eng) => ({
        ...(eng?.limits || defaultSettings),
        acceptingSessions: eng?.acceptingSessions ?? true
    });

    const [draft, setDraft] = useState(() => buildDraft(activeEngine));
    const [isBusy, setIsBusy] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const {showSuccess} = useAppSnackbar();

    const getEngineName = (id) => {
        return engineList.find((item) => item.id === id)?.displayName || id || engineList[0].displayName;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (action === "details") {
            onClose();
            return;
        }
        setIsBusy(true);
        setErrorMessage("");
        try {
            if (action === "settings") {
                await updatePlaygroundAdminSettings(activeEngine.id, draft);
            } else if (action === "extend" && row) {
                await extendPlaygroundAdminSession(row.userId, row.id);
            }
            showSuccess(`Đã ${PLAYGROUND_ADMIN_ACTIONS[action].toLowerCase()} thành công.`);
            onClose();
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(typeof detail === "string" ? detail : "Thao tác thất bại. Hãy kiểm tra lại phiên.");
            setIsBusy(false);
        }
    };

    const statusLabel = PLAYGROUND_SESSION_STATUS[row?.status]?.label || row?.status;

    return (
        <Dialog
            open
            fullWidth
            maxWidth="xs"
            onClose={() => !isBusy && onClose()}
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit,
                    sx: {
                        borderRadius: 2.5,
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle sx={{fontWeight: 700, fontSize: "1.125rem", p: 0, mb: 2}}>
                {PLAYGROUND_ADMIN_ACTIONS[action]}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3, overflowWrap: "anywhere"}}>
                {action === "settings" ? (
                    <Stack spacing={3} sx={{mt: 0.75}}>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Thay đổi áp dụng cho các phiên mới. Phiên đang chạy vẫn giữ giới hạn hiện tại.
                        </Typography>

                        {engineList.length > 1 && (
                            <TextField
                                select
                                fullWidth
                                label="Hệ quản trị"
                                value={activeEngine.id}
                                onChange={(e) => {
                                    const nextId = e.target.value;
                                    const nextEngine = engineList.find((item) => item.id === nextId);
                                    setEngineId(nextId);
                                    setDraft(buildDraft(nextEngine));
                                }}
                            >
                                {engineList.map((item) => (
                                    <MenuItem key={item.id} value={item.id}>
                                        <Stack direction="row" spacing={1.25} sx={{alignItems: "center"}}>
                                            <DatabaseEngineIcon engine={item.id} label={item.displayName} size={18} />
                                            <span>{item.displayName}</span>
                                        </Stack>
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}

                        {PLAYGROUND_ADMIN_FIELD_DEFS.map(({key, label, defaultMin, defaultMax}) => {
                            const [min, max] = activeEngine.limitsBounds?.[key] || [defaultMin, defaultMax];
                            return (
                                <TextField
                                    key={key}
                                    fullWidth
                                    required
                                    type="number"
                                    label={label}
                                    helperText={`Từ ${min} đến ${max}`}
                                    slotProps={{htmlInput: {min, max, step: 1}}}
                                    value={draft[key]}
                                    onChange={(e) => setDraft({
                                        ...draft,
                                        [key]: e.target.value === "" ? "" : Number(e.target.value)
                                    })}
                                />
                            );
                        })}

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={Boolean(draft.acceptingSessions)}
                                    onChange={(e) => setDraft({...draft, acceptingSessions: e.target.checked})}
                                />
                            }
                            label="Cho phép tạo phiên mới"
                        />
                    </Stack>
                ) : (
                    <Stack spacing={1.25}>
                        <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                            {row.name} · {row.userName || "Người dùng"} #{row.userId}
                        </Typography>

                        {action === "extend" && (
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Thời điểm hết hạn mới là {formatDateTime(Date.parse(row.expiresAt) + 1800 * 1000)}.
                            </Typography>
                        )}

                        {action === "details" && (
                            <Stack spacing={0.75} sx={{typography: "body2", color: "text.secondary"}}>
                                <Typography variant="body2">Mã phiên: <strong>{row.id}</strong></Typography>
                                <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                                    <Typography variant="body2">Môi trường:</Typography>
                                    <DatabaseEngineIcon engine={row.engine} label={getEngineName(row.engine)} size={16} />
                                    <Typography variant="body2">
                                        <strong>{getEngineName(row.engine)}</strong> · {row.datasetName || row.dataset} · {statusLabel}
                                    </Typography>
                                </Stack>
                                <Typography variant="body2">Tạo lúc: {formatDateTime(row.createdAt)}</Typography>
                                <Typography variant="body2">Hết hạn lúc: {formatDateTime(row.expiresAt)}</Typography>
                                <Typography variant="body2">
                                    Giới hạn: {row.limits?.cpu ?? 25}% CPU · {row.limits?.memory ?? 128} MiB
                                </Typography>
                                <Typography variant="body2">
                                    Đang dùng: {row.usage?.cpu ?? "—"}% CPU · {row.usage?.memory ?? "—"} MiB
                                </Typography>
                            </Stack>
                        )}
                    </Stack>
                )}

                {errorMessage && (
                    <Alert severity="error" sx={{mt: 2.5, borderRadius: 1.5}}>
                        {errorMessage}
                    </Alert>
                )}
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1.25}}>
                <Button onClick={onClose} disabled={isBusy} sx={{color: "text.secondary"}}>
                    {action === "details" ? "Đóng" : "Hủy"}
                </Button>
                {action !== "details" && (
                    <Button type="submit" variant="contained" disabled={isBusy}>
                        {action === "settings" ? "Lưu cấu hình" : PLAYGROUND_ADMIN_ACTIONS[action]}
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
};
