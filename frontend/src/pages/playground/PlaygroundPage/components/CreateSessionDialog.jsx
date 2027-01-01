import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {StorageOutlined} from "@mui/icons-material";
import {AnimatedDatabaseIcon} from "@ui/icon/AnimatedDatabaseIcon.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";

export const CreateSessionDialog = ({
    form,
    engines,
    selectedEngine,
    availableTemplates,
    ttl,
    isBusy,
    onClose,
    onChangeForm,
    onChangeEngine,
    onSubmit
}) => {
    if (!form) return null;

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit();
    };

    return (
        <Dialog
            open
            fullWidth
            maxWidth="xs"
            onClose={onClose}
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
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2.5
                }}
            >
                <StorageOutlined sx={{color: "primary.main", fontSize: 22}} />
                Tạo Playground
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <Stack spacing={2.5} sx={{mt: 0.75}}>
                    <TextField
                        fullWidth
                        required
                        label="Tên phiên"
                        value={form.name}
                        onChange={(e) => onChangeForm({...form, name: e.target.value.slice(0, 64)})}
                        autoFocus
                    />

                    {engines.length > 1 && (
                        <TextField
                            select
                            fullWidth
                            label="Hệ quản trị"
                            value={form.engine}
                            onChange={(e) => onChangeEngine(e.target.value)}
                        >
                            {engines.map((item) => (
                                <MenuItem key={item.id} value={item.id}>
                                    <Stack direction="row" spacing={1.25} sx={{alignItems: "center"}}>
                                        <DatabaseEngineIcon engine={item.id} label={item.displayName} size={18} />
                                        <span>{item.displayName}</span>
                                    </Stack>
                                </MenuItem>
                            ))}
                        </TextField>
                    )}

                    <TextField
                        select
                        fullWidth
                        label="Dữ liệu ban đầu"
                        value={form.dataset}
                        onChange={(e) => onChangeForm({...form, dataset: e.target.value})}
                    >
                        {availableTemplates.map((template) => (
                            <MenuItem key={template.key} value={template.key}>
                                {template.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {selectedEngine.displayName} · {selectedEngine.diskMb ?? 50} MB · Tự xóa sau{" "}
                        {selectedEngine.limits?.ttl ?? ttl} phút
                    </Typography>

                    {selectedEngine.acceptingSessions === false && (
                        <Alert severity="warning" sx={{borderRadius: 1.5}}>
                            {selectedEngine.displayName} hiện đang tạm ngưng tạo phiên mới để bảo trì.
                        </Alert>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1.25}}>
                <Button onClick={onClose} disabled={isBusy} sx={{color: "text.secondary"}}>
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    startIcon={isBusy ? <AnimatedDatabaseIcon size={17} /> : undefined}
                    disabled={!form.name.trim() || isBusy || selectedEngine.acceptingSessions === false}
                >
                    {isBusy ? "Đang khởi tạo…" : "Khởi tạo"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
