import {useState} from "react";
import {Drawer, IconButton} from "@mui/material";
import {
    CheckCircleOutlined, Close, ContentCopy, ErrorOutlined, History, HourglassEmpty,
    OpenInNew, Search, SearchOff, Schedule
} from "@mui/icons-material";
import {enqueueSnackbar} from "notistack";
import "./history.css";

const filters = ["Tất cả", "Thành công", "Lỗi"];
const clock = new Intl.DateTimeFormat("vi-VN", {hour:"2-digit", minute:"2-digit", second:"2-digit"});

async function copySql(sql) {
    try {
        await navigator.clipboard.writeText(sql);
        enqueueSnackbar("Đã sao chép SQL", {variant: "success"});
    } catch {
        enqueueSnackbar("Không thể sao chép. Hãy chọn văn bản và sao chép thủ công.", {variant: "warning"});
    }
}

function HistoryEntry({item, onOpen}) {
    const [expanded, setExpanded] = useState(false);
    const {sql, time, ms, pending, error} = item;
    const state = pending ? "running" : error ? "failed" : "success";
    const Icon = pending ? HourglassEmpty : error ? ErrorOutlined : CheckCircleOutlined;
    const long = sql.length > 210 || sql.split("\n", 5).length > 4;
    const preview = long && !expanded ? sql.split("\n", 4).join("\n").slice(0, 210).trimEnd() + "…" : sql;
    return <li className="qh-entry">
        <div className="qh-row">
            <strong className={"qh-state " + state}><Icon/>{pending ? "Đang chạy" : error ? "Lỗi" : "Thành công"}</strong>
            {ms != null && <span>{ms} ms</span>}
            <time><Schedule/>{clock.format(time)}</time>
        </div>
        <pre>{preview}</pre>
        {error && <div className="qh-error">{error}</div>}
        <div className="qh-row qh-actions">
            {long && <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                {expanded ? "Thu gọn" : "Xem đầy đủ"}
            </button>}
            <IconButton size="small" title="Sao chép SQL" onClick={() => copySql(sql)}><ContentCopy/></IconButton>
            <button className="qh-open" onClick={() => onOpen(sql)}><OpenInNew/>Mở tab mới</button>
        </div>
    </li>;
}

export function QueryHistory({items, dark, onOpen}) {
    const [open, setOpen] = useState(false);
    const [term, setTerm] = useState("");
    const [filter, setFilter] = useState(0);
    const query = term.trim().toLowerCase();
    const visible = items.filter(item => (!filter || (!item.pending && (item.error ? 2 : 1) === filter))
        && item.sql.toLowerCase().includes(query));

    function close() {
        setOpen(false);
        setTerm("");
        setFilter(0);
    }

    return <>
        <button className="qh-trigger" title="Lịch sử truy vấn" aria-expanded={open} onClick={() => setOpen(true)}>
            <History sx={{fontSize:18}}/>Lịch sử
            {items.length > 0 && <span>{items.length}</span>}
        </button>
        <Drawer open={open} anchor="right" onClose={close} className={"pg qh " + (dark ? "pg-dark" : "")}
            slotProps={{paper: {"aria-label":"Lịch sử truy vấn"}, backdrop: {sx:{backgroundColor:"rgba(12,24,48,.28)"}}}}>
            <div className="qh-head">
                <div className="qh-row">
                    <div className="qh-icon"><History/></div>
                    <div><h2>Lịch sử truy vấn</h2><p>Tối đa 15 truy vấn gần nhất · Xóa khi tải lại trang</p></div>
                    <IconButton title="Đóng lịch sử" onClick={close}><Close/></IconButton>
                </div>
                <div className="qh-search">
                    <Search/>
                    <input aria-label="Tìm truy vấn" placeholder="Tìm theo câu SQL, tên bảng hoặc cột…" value={term}
                        onChange={e => setTerm(e.target.value)}/>
                    {term && <IconButton size="small" title="Xóa tìm kiếm" onClick={() => setTerm("")}><Close/></IconButton>}
                </div>
                <div className="qh-filters">
                    {filters.map((label, i) => <button key={label} aria-pressed={filter === i} onClick={() => setFilter(i)}>
                        {label}
                    </button>)}
                </div>
            </div>
            {visible.length ? <ol key={filter + term} className="qh-list">
                {visible.map(item => <HistoryEntry key={item.time} item={item} onOpen={sql => {
                    onOpen(sql);
                    close();
                }}/>)}
            </ol> : <div className="qh-empty">
                {items.length ? <SearchOff/> : <History/>}
                <b>{items.length ? "Không tìm thấy truy vấn" : "Chưa có truy vấn"}</b>
                <p>{items.length ? "Thử từ khóa hoặc bộ lọc khác." : "Chạy SQL để xem lịch sử tại đây."}</p>
            </div>}
        </Drawer>
    </>;
}
