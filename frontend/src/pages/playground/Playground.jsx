import {useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, LinearProgress} from "@mui/material";
import {ArrowForward as ArrowRight, SchoolOutlined as GraduationCap, ShoppingBagOutlined as ShoppingBag, Business as Building2, Storage as Database, Add as Plus, Schedule as Clock3, DnsOutlined as HardDrive, DeleteOutlined as Trash2} from "@mui/icons-material";
import {useAuth} from "@hooks/auth/useAuth.js";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {useIsDarkMode} from "@stores/useThemeStore.js";
import {list, create, destroy, defaults} from "./playground";
import {Workspace} from "./Workspace.jsx";
import "./playground.css";

const sections = {admin: ADMIN_SIDEBAR_SECTIONS, teacher: TEACHER_SIDEBAR_SECTIONS, user: STUDENT_SIDEBAR_SECTIONS};
const templates = [
    ["shop", "Cửa hàng", ShoppingBag, "Khách hàng, sản phẩm và đơn hàng", "#1763ec"],
    ["school", "Trường học", GraduationCap, "Sinh viên, học phần và điểm thi", "#8954dd"],
    ["office", "Nhân sự", Building2, "Phòng ban, nhân viên và tiền lương", "#008d78"],
    ["empty", "Database trống", Database, "Tự tạo bảng và nhập dữ liệu", "#677388"]
];

function Dashboard({userId}) {
    const navigate = useNavigate();
    const {data, isPending, isError, refetch} = useQuery({
        queryKey: ["playgrounds", userId], queryFn: list, staleTime: 0, refetchInterval: 15000
    });
    const {data: config} = useQuery({
        queryKey: ["playground-defaults"], queryFn: defaults, refetchInterval: 15000
    });
    const ttl = config?.ttl ?? "…";
    const session = data?.[0];
    const [form, setForm] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const open = (dataset) => setForm({dataset, name: templates.find(t => t[0] === dataset)[1]});
    async function submit() {
        setBusy(true);
        try {
            const result = await create(form);
            navigate("/playground/" + result.id);
        } catch (e) {
            setError(e.response?.data?.detail || "Không thể tạo phiên.");
            setForm(null);
            refetch();
        } finally {
            setBusy(false);
        }
    }
    return <div className="pg-home">
        <div className="pg-banner">
            <div className="pg-grid"/>
            <div className="pg-art" aria-hidden="true">{[0, 1, 2].map(i => <i key={i}/>)}</div>
            <div className="pg-row"><Database sx={{fontSize: 17}}/> SQLite 3 <span>·</span> <Clock3 sx={{fontSize: 16}}/> {ttl} phút <span>·</span> <HardDrive sx={{fontSize: 16}}/> 50 MB</div>
            <h1>DB Playground</h1>
            <p>Tạo database riêng và chạy SQL ngay trên trình duyệt.</p>
            <Button variant="contained" disabled={!data || busy} onClick={() => session ? navigate("/playground/" + session.id) : open("empty")}
                startIcon={session ? <ArrowRight/> : <Plus/>}>{session ? "Mở phiên hiện tại" : "Tạo Playground"}</Button>
        </div>
        {isPending && <LinearProgress/>}
        {(error || isError) && <Alert severity="error">{error || "Không thể tải danh sách phiên."}</Alert>}
        {session && <div className="pg-session pg-row">
            <Database/><b>{session.name}</b>
            <span>{session.expiresAt ? "Hết hạn lúc " + new Date(session.expiresAt * 1000).toLocaleTimeString("vi-VN") :
                session.status === "FAILED" ? "Khởi tạo thất bại" : "Đang khởi tạo…"}</span>
            <Button color="error" disabled={session.status === "PROVISIONING"} startIcon={<Trash2 sx={{fontSize: 16}}/>} onClick={async () => {
                if (!window.confirm("Xóa phiên và toàn bộ dữ liệu?")) return;
                try {
                        await destroy(session.id);
                        await refetch();
                    } catch {
                        setError("Không thể xóa phiên.");
                    }
            }}>Xóa phiên</Button>
        </div>}
        <h2>Chọn dữ liệu khởi đầu</h2>
        <p>{session ? "Hãy tải dữ liệu cần giữ và xóa phiên hiện tại trước khi tạo phiên mới." : `Mỗi tài khoản có một phiên. Dữ liệu tự xóa sau ${ttl} phút.`}</p>
        <div className="pg-templates">
            {templates.map(([key, name, Icon, desc, color]) => <button key={key} onClick={() => open(key)} disabled={!!session || !data}>
                <div className="pg-row"><span style={{color, background: color + "16"}}><Icon sx={{fontSize: 25}}/></span><ArrowRight sx={{fontSize: 18}}/></div>
                <h3>{name}</h3><p>{desc}</p>
            </button>)}
        </div>
        {form && <Dialog open fullWidth maxWidth="xs" onClose={() => !busy && setForm(null)}>
            <DialogTitle>Tạo Playground</DialogTitle>
            <DialogContent>
                <TextField fullWidth margin="normal" label="Tên phiên" value={form.name}
                    onChange={e => setForm({...form, name: e.target.value.slice(0, 64)})}/>
                <TextField select fullWidth margin="normal" label="Dữ liệu ban đầu" value={form.dataset}
                    onChange={e => setForm({...form, dataset: e.target.value})}>
                    {templates.map(([key, name]) => <MenuItem key={key} value={key}>{name}</MenuItem>)}
                </TextField>
                <p>SQLite · 50 MB · Tự xóa sau {ttl} phút</p>
            </DialogContent>
            <DialogActions><Button disabled={busy} onClick={() => setForm(null)}>Hủy</Button>
                <Button variant="contained" disabled={!form.name.trim() || busy} onClick={submit}>Khởi tạo</Button></DialogActions>
        </Dialog>}
    </div>;
}

export function Playground() {
    const {id} = useParams();
    const {activeRole, user} = useAuth();
    const dark = useIsDarkMode();
    return <div className={"pg " + (dark ? "pg-dark" : "")}>
        {id ? <Workspace key={id} id={id} dark={dark}/> :
            <SidebarLayout sidebarSections={sections[activeRole]} navbarConfig={WORKSPACE_NAVBAR_CONFIG}>
                <Dashboard userId={user.id}/>
            </SidebarLayout>}
    </div>;
}
