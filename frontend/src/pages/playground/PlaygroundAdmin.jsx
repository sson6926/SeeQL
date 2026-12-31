import {useEffect, useState} from "react";
import {
    Alert, Avatar, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider,
    LinearProgress, MenuItem, Paper, Stack, Tab, Tabs, TextField, Typography
} from "@mui/material";
import {DnsOutlined, MemoryOutlined, SpeedOutlined, SettingsOutlined, StorageOutlined} from "@mui/icons-material";
import {useSnackbar} from "notistack";
import {ROOT_URL, v1HttpClient as http} from "@utils/http/httpClient.js";

const base = "/playground/admin";
const statuses = {READY: "Đang chạy", FAILED: "Lỗi", PROVISIONING: "Đang tạo"};
const actions = {stop: "Dừng phiên", extend: "Gia hạn 30 phút", settings: "Cấu hình", details: "Chi tiết phiên"};
const fieldLabels = {
    ttl: ["Thời hạn (phút)", 5, 240],
    capacity: ["Số phiên tối đa", 1, 50],
    cpu: ["CPU (% một lõi)", 10, 100],
    memory: ["RAM (MiB)", 128, 512]
};
const fallbackEngine = {
    id: "sqlite",
    displayName: "SQLite 3",
    limitsBounds: {ttl: [5, 240], capacity: [1, 50], cpu: [10, 100], memory: [128, 512]},
};
const date = value => value ? new Date(value * 1000).toLocaleString("vi-VN") : "—";
const limitsText = l => l ? `${l.ttl} phút · ${l.capacity} phiên · ${l.cpu}% CPU · ${l.memory} MiB` : "—";

function useMonitor() {
    const [data, setData] = useState(null);
    const [offline, setOffline] = useState(false);
    useEffect(() => {
        let stopped = false, socket, timer;
        function retry() {
            if (stopped) return;
            setOffline(true);
            timer = setTimeout(open, 4000);
        }
        async function open() {
            try {
                const ticket = await http.post(base + "/ticket");
                if (stopped) return;
                const url = new URL(ROOT_URL + base + "/ws", location.href);
                url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
                socket = new WebSocket(url);
                socket.onopen = () => socket.send(ticket.data);
                socket.onmessage = event => {
                    const state = JSON.parse(event.data);
                    setData({...state, offset: state.serverTime - Date.now() / 1000});
                    setOffline(false);
                };
                socket.onclose = e => {
                    if (stopped) return;
                    if (e.code === 1000) open();
                    else retry();
                };
            } catch (error) {
                if (error.response?.status === 403) {
                    setData(null);
                    setOffline(true);
                } else retry();
            }
        }
        open();
        return () => {
            stopped = true;
            clearTimeout(timer);
            socket?.close();
        };
    }, []);
    return {data, offline};
}

function Countdown({row, offset}) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);
    if (!row.expiresAt) return "—";
    const left = Math.max(0, Math.ceil(row.expiresAt - now / 1000 - offset));
    const duration = row.expiresAt - (row.createdAt || row.expiresAt - 3600);
    return <Box sx={{minWidth: 92, fontVariantNumeric: "tabular-nums"}}>
        {Math.floor(left / 60)} phút {String(left % 60).padStart(2, "0")}s
        <LinearProgress variant="determinate" value={Math.min(100, 100 * left / duration)}
            color={left < 300 ? "warning" : "primary"} sx={{mt: .7, borderRadius: 2}}/>
    </Box>;
}

function Summary({sessions, settings}) {
    const running = sessions.filter(r => r.status === "READY");
    const total = key => running.some(r => !r.usage) ? "—" :
        running.reduce((sum, row) => sum + row.usage[key], 0).toFixed(key === "cpu" ? 2 : 1);
    const stats = [
        [StorageOutlined, "Đang chạy", running.length, "/ " + settings.capacity, "#1677dc"],
        [DnsOutlined, "Đang khởi tạo", sessions.filter(r => r.status === "PROVISIONING").length, "phiên", "#b57109"],
        [SpeedOutlined, "CPU sử dụng", total("cpu"), "%", "#8057cf"],
        [MemoryOutlined, "RAM sử dụng", total("memory"), "MiB", "#009578"]
    ];
    return <Box sx={{display: "grid", gap: 1.5, gridTemplateColumns: {xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)"}}}>
        {stats.map(([Icon, label, value, unit, color]) => <Paper key={label} variant="outlined" sx={{p: 2, borderRadius: 3}}>
            <Stack direction="row" sx={{alignItems: "center", gap: 1}}>
                <Icon sx={{color, fontSize: 20}}/><Typography variant="body2" color="text.secondary">{label}</Typography>
            </Stack>
            <Typography variant="h5" sx={{fontWeight: 700, mt: 1}}>{value} <Typography component="span" color="text.secondary">{unit}</Typography></Typography>
        </Paper>)}
    </Box>;
}

function ActionDialog({action, row, settings, engines, engineSettings, defaultEngine, close}) {
    const engineList = engines?.length ? engines : [fallbackEngine];
    const [engineId, setEngineId] = useState(defaultEngine || engineList[0].id);
    const activeEngine = engineList.find(e => e.id === engineId) || engineList[0];
    const activeSettings = engineSettings?.[activeEngine.id] || settings;
    const [draft, setDraft] = useState(activeSettings);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const {enqueueSnackbar} = useSnackbar();
    const engineName = id => engineList.find(e => e.id === id)?.displayName || id || engineList[0].displayName;
    async function save(event) {
        event.preventDefault();
        setBusy(true);
        try {
            const path = row && base + "/sessions/" + row.userId + "/" + row.id;
            if (action === "settings") await http.put(base + "/settings/" + activeEngine.id, draft);
            else if (action === "extend") await http.post(path + "/extend");
            else await http.delete(path);
            enqueueSnackbar("Đã " + actions[action].toLowerCase() + " thành công.", {variant: "success"});
            close();
        } catch (e) {
            const detail = e.response?.data?.detail;
            setError(typeof detail === "string" ? detail : "Thao tác thất bại. Hãy kiểm tra lại phiên.");
            setBusy(false);
        }
    }
    return <Dialog open fullWidth maxWidth="xs" onClose={() => !busy && close()}>
        <form onSubmit={save}>
            <DialogTitle>{actions[action]}</DialogTitle>
            <DialogContent sx={{overflowWrap: "anywhere"}}>
                {action === "settings" ? <Stack spacing={2}>
                    <Typography color="text.secondary">Thay đổi áp dụng cho các phiên mới. Phiên đang chạy vẫn giữ giới hạn hiện tại.</Typography>
                    {engineList.length > 1 && <TextField select label="Hệ quản trị" value={activeEngine.id}
                        onChange={e => {
                            const nextId = e.target.value;
                            setEngineId(nextId);
                            setDraft(engineSettings?.[nextId] || settings);
                        }}>
                        {engineList.map(item => <MenuItem key={item.id} value={item.id}>{item.displayName}</MenuItem>)}
                    </TextField>}
                    {Object.entries(fieldLabels).map(([key, [label, defaultMin, defaultMax]]) => {
                        const [min, max] = activeEngine.limitsBounds?.[key] || [defaultMin, defaultMax];
                        return <TextField key={key} required type="number"
                            label={label} helperText={`Từ ${min} đến ${max}`} slotProps={{htmlInput: {min, max, step: 1}}}
                            value={draft[key]} onChange={e => setDraft({...draft, [key]: e.target.value === "" ? "" : Number(e.target.value)})}/>;
                    })}
                </Stack> : <Stack spacing={1.5}>
                    <Typography sx={{fontWeight: 600}}>{row.name} · {row.userName} #{row.userId}</Typography>
                    {action === "stop" && <Alert severity="warning">Dừng ngay sẽ xóa toàn bộ dữ liệu của phiên. Không thể hoàn tác.</Alert>}
                    {action === "extend" && <Typography>Thời điểm hết hạn mới là {date(row.expiresAt + 1800)}.</Typography>}
                    {action === "details" && <>
                        <Typography>Mã phiên · {row.id}</Typography>
                        <Typography>{engineName(row.engine)} · {row.dataset} · {statuses[row.status]}</Typography>
                        <Typography>Tạo lúc {date(row.createdAt)}</Typography>
                        <Typography>Hết hạn lúc {date(row.expiresAt)}</Typography>
                        <Typography>Giới hạn · {row.limits?.cpu ?? 25}% CPU · {row.limits?.memory ?? 128} MiB</Typography>
                        <Typography>Đang dùng · {row.usage?.cpu ?? "—"}% CPU · {row.usage?.memory ?? "—"} MiB</Typography>
                    </>}
                </Stack>}
                {error && <Alert severity="error" sx={{mt: 2}}>{error}</Alert>}
            </DialogContent>
            <DialogActions>
                <Button onClick={close} disabled={busy}>{action === "details" ? "Đóng" : "Hủy"}</Button>
                {action !== "details" && <Button type="submit" variant="contained" disabled={busy}
                    color={action === "stop" ? "error" : "primary"}>{action === "settings" ? "Lưu cấu hình" : actions[action]}</Button>}
            </DialogActions>
        </form>
    </Dialog>;
}

export function PlaygroundAdmin() {
    const {data, offline} = useMonitor();
    const [tab, setTab] = useState(0);
    const [search, setSearch] = useState("");
    const [dialog, setDialog] = useState(null);
    if (!data) return offline ? <Alert severity="error">Không thể tải dữ liệu quản trị. Kiểm tra quyền truy cập và kết nối.</Alert> : <LinearProgress/>;
    const {sessions, settings, engineSettings, engines, defaultEngine, audit, offset} = data;
    const engineList = engines?.length ? engines : [fallbackEngine];
    const engineName = id => engineList.find(e => e.id === id)?.displayName || id || engineList[0].displayName;
    const rows = sessions.filter(r => [r.userName, r.userId, r.name, r.id, r.dataset, engineName(r.engine)].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
    return <Stack spacing={2.5} sx={{maxWidth: 1280, mx: "auto", p: {xs: 1.5, md: 3}}}>
        <Stack direction="row" sx={{gap: 2, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap"}}>
            <Box>
                <Typography variant="h5" sx={{fontWeight: 700}}>Phiên Playground</Typography>
                <Typography variant="body2" color="text.secondary">{engineList.map(e => e.displayName).join(", ")} · {settings.ttl} phút mặc định · {settings.cpu}% CPU và {settings.memory} MiB mỗi phiên</Typography>
            </Box>
            <Stack direction="row" sx={{alignItems: "center", gap: 1.5}}>
                <Chip size="small" color={offline ? "warning" : "success"} variant="outlined" label={offline ? "Mất kết nối" : "Trực tuyến"}/>
                <Button variant="outlined" startIcon={<SettingsOutlined/>} disabled={offline} onClick={() => setDialog({action: "settings"})}>Cấu hình</Button>
            </Stack>
        </Stack>
        <Summary sessions={sessions} settings={settings}/>
        <Paper variant="outlined" sx={{borderRadius: 3, overflow: "hidden"}}>
            <Stack direction="row" sx={{flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", px: 2, py: 1, gap: 1}}>
                <Tabs value={tab} onChange={(_, value) => setTab(value)}>
                    <Tab label={`Phiên (${sessions.length})`}/><Tab label="Nhật ký quản trị"/>
                </Tabs>
                {!tab && <TextField size="small" placeholder="Tìm người dùng, tên hoặc mã phiên" value={search}
                    onChange={e => setSearch(e.target.value)} sx={{width: 320, maxWidth: "100%"}}/>}
            </Stack>
            <Divider/>
            {tab === 0 ? rows.map(row => <Stack key={row.id} direction="row"
                sx={{alignItems: "center", flexWrap: "wrap", gap: 2, p: 2.5, borderBottom: 1, borderColor: "divider", "&:last-child": {border: 0}}}>
                <Avatar variant="rounded" sx={{bgcolor: "action.hover", color: "primary.main"}}><StorageOutlined/></Avatar>
                <Box sx={{flex: "1 1 160px", minWidth: 0, overflowWrap: "anywhere"}}>
                    <Typography sx={{fontWeight: 600}}>{row.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{row.userName || "Người dùng"} #{row.userId} · {engineName(row.engine)} · {row.dataset}</Typography>
                </Box>
                <Chip size="small" variant="outlined" color={row.status === "READY" ? "success" : row.status === "FAILED" ? "error" : "warning"} label={statuses[row.status]}/>
                <Box sx={{minWidth: 145}}><Typography variant="caption" color="text.secondary">Tạo lúc</Typography>
                    <Typography variant="body2">{date(row.createdAt)}</Typography></Box>
                <Countdown row={row} offset={offset}/>
                <Stack direction="row" sx={{gap: .5, flexWrap: "wrap"}}>
                    <Button size="small" onClick={() => setDialog({action: "details", row})}>Chi tiết</Button>
                    <Button size="small" variant="outlined" disabled={offline || !row.limits || row.status !== "READY"}
                        onClick={() => setDialog({action: "extend", row})}>+30 phút</Button>
                    <Button size="small" color="error" disabled={offline || row.status === "PROVISIONING"}
                        onClick={() => setDialog({action: "stop", row})}>Dừng</Button>
                </Stack>
            </Stack>) : audit.map(entry => <Box key={entry.at} sx={{p: 2, borderBottom: 1, borderColor: "divider", overflowWrap: "anywhere"}}>
                <Typography sx={{fontWeight: 600}}>{actions[entry.action]} · {entry.actor} #{entry.actorId}</Typography>
                <Typography variant="body2" color="text.secondary">{date(entry.at)} · {entry.sid ?
                    `${entry.name} (#${entry.userId})${entry.engine ? ` · ${engineName(entry.engine)}` : ""} · ${entry.sid}` :
                    `${entry.engine ? engineName(entry.engine) + " · " : ""}${limitsText(entry.limits)}`}</Typography>
            </Box>)}
            {!(tab ? audit : rows).length && <Typography align="center" color="text.secondary" sx={{py: 7}}>
                {tab ? "Chưa có thao tác quản trị." : search ? "Không tìm thấy phiên phù hợp." : "Chưa có phiên Playground nào."}
            </Typography>}
        </Paper>
        {dialog && <ActionDialog {...dialog} settings={settings} engineSettings={engineSettings} engines={engineList} defaultEngine={defaultEngine} close={() => setDialog(null)}/>}
    </Stack>;
}
