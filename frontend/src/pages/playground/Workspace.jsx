import {enqueueSnackbar} from "notistack";
import {useEffect, useRef, useState} from "react";
import {Link} from "react-router-dom";
import Editor from "@monaco-editor/react";
import {ArrowBack as ArrowLeft, Schedule as Clock3, Storage as Database, FileDownloadOutlined as Download, DescriptionOutlined as FileCode2, Key as KeyRound, PlayArrow as Play, Add as Plus, RestartAlt as RotateCcw, Stop as Square, TableChartOutlined as Table2, FileUploadOutlined as Upload, Close as X, ViewSidebarOutlined as PanelLeft} from "@mui/icons-material";
import {IconThemeToggle} from "@ui/navbar/sub-components/ThemeToggle.jsx";
import {AccountTreeOutlined} from "@mui/icons-material";
import {QueryHistory} from "./QueryHistory.jsx";
import {SchemaDiagram} from "./SchemaDiagram.jsx";
import {connect, download, examples, quoteIdent} from "./playground";

const fallbackEngineInfo = {
    id: "sqlite",
    displayName: "SQLite 3",
    quoteChar: '"',
    exportFormat: "db",
    exportFilename: "playground.db",
    examples,
    capabilities: {export: true, diagram: true, reset: true, cancel: true},
};

function Timer({until}) {
    const [now, tick] = useState(Date.now);
    useEffect(() => {
        const interval = setInterval(() => tick(Date.now()), 1000);
        return () => clearInterval(interval);
    }, []);
    const left = Math.max(0, Math.ceil((until - now) / 1000));
    return <strong className="pg-row" style={{color: left <= 300 ? "#e85c3a" : undefined}}>
        <Clock3 sx={{fontSize: 16}}/>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
    </strong>;
}

function Output({results, busy, ms, error}) {
    const [index, select] = useState(0);
    const result = results[index] || results[0];
    return <section className="pg-output">
        <div className="pg-bar"><b>Kết quả</b>
            {results.length > 1 && <select value={index} onChange={e => select(Number(e.target.value))}>
                {results.map((_, i) => <option key={i} value={i}>Câu {i + 1}</option>)}
            </select>}
            <span className="pg-spacer"/>
            {busy ? "Đang chạy…" : result && !error && <span className="pg-success">{result.columns.length ?
                result.rows.length + (result.truncated ? "+ dòng (giới hạn hiển thị)" : " dòng") : result.changed + " dòng thay đổi"} · {ms} ms</span>}
        </div>
        {error && <div className="pg-error" role="alert">{error}</div>}
        <div className="pg-scroll">
            {result?.columns.length ? <table>
                <thead><tr><th>#</th>{result.columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
                <tbody>{result.rows.map((r, i) => <tr key={i}><td>{i + 1}</td>
                    {r.map((v, j) => <td key={j}>{v ?? <em>NULL</em>}</td>)}</tr>)}</tbody>
            </table> : !error && !busy && <div className="pg-empty"><Table2 sx={{fontSize: 28}}/>
                {result ? "Thực thi thành công" : "Chạy SQL để xem kết quả"}</div>}
        </div>
    </section>;
}

export function Workspace({id, dark}) {
    const socket = useRef(null);
    const editor = useRef(null);
    const upload = useRef(null);
    const [session, setSession] = useState(null);
    const [status, setStatus] = useState("Đang kết nối…");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [results, setResults] = useState([]);
    const [info, setInfo] = useState({});
    const [warning, setWarning] = useState(false);
    const [sidebar, showSidebar] = useState(() => window.innerWidth > 740);
    const [tabs, setTabs] = useState(() => JSON.parse(sessionStorage.getItem(id) || "[]"));
    const [history, setHistory] = useState([]);
    const [tab, choose] = useState(0);
    const diagramRequest = useRef(null);
    const diagramTab = useRef(null);
    const [diagram, setDiagram] = useState(null);
    const [showMap, setShowMap] = useState(false);
    const [height, resize] = useState(48);
    const sql = tabs[tab] || "";
    const ready = status === "Online";
    const engineInfo = session?.engineInfo || fallbackEngineInfo;
    const exportExt = engineInfo.exportFormat || "db";
    const capabilities = engineInfo.capabilities || fallbackEngineInfo.capabilities;
    useEffect(() => {
        if (showMap) diagramTab.current?.scrollIntoView({block:"nearest", inline:"nearest"});
    }, [showMap, ready]);

    useEffect(() => {
        const mobile = matchMedia("(max-width: 740px)");
        const sync = () => showSidebar(!mobile.matches);
        mobile.addEventListener("change", sync);
        return () => mobile.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        try {
            if (tabs.length) sessionStorage.setItem(id, JSON.stringify(tabs));
        } catch {
            enqueueSnackbar("Trình duyệt không còn chỗ lưu các tab SQL.", {variant: "warning", preventDuplicate: true});
        }
    }, [id, tabs]);

    useEffect(() => {
        let stopped = false, retry, attempts = 0;
        function reconnect() {
            if (stopped) return;
            setHistory(items => items.map(item => item.pending ? {...item, pending: false, error: "Mất kết nối khi đang chạy."} : item));
            diagramRequest.current = null;
            setShowMap(false);
            setStatus("Đang kết nối lại…");
            setBusy(false);
            retry = setTimeout(start, Math.min(8000, 1000 * 2 ** attempts++));
        }
        async function start() {
            try {
                const ws = await connect(id);
                if (stopped) return ws.close();
                socket.current = ws;
                ws.onclose = e => {
                    if (stopped) return;
                    if (e.code === 4410) setStatus("Phiên đã hết hạn hoặc bị xóa");
                    else if (e.code !== 4500) reconnect();
                };
                ws.onmessage = ({data}) => {
                    const event = JSON.parse(data);
                    if (event.type === "session") {
                        attempts = 0;
                        const meta = event.engineInfo || fallbackEngineInfo;
                        setSession({...event, engineInfo: meta, until: Date.now() + (event.expiresAt - event.serverTime) * 1000});
                        setStatus(event.status === "READY" ? "Đang đọc schema…" :
                            event.status === "FAILED" ? "Không thể khởi tạo database" : `Đang khởi tạo ${meta.displayName}…`);
                        const initialSql = meta.examples?.[event.dataset] ?? examples[event.dataset] ?? "";
                        setTabs(t => t.length ? t : [initialSql]);
                    } else if (event.type === "extended") {
                        setSession(prev => ({...prev, expiresAt: event.expiresAt,
                            until: Date.now() + (event.expiresAt - event.serverTime) * 1000}));
                        setWarning(false);
                    } else if (event.type === "expiring") {
                        setWarning(true);
                    } else if (diagramRequest.current) {
                        const pending = diagramRequest.current;
                        if (event.type === "rows") pending.keys.push(...event.rows);
                        if (event.type === "summary") pending.truncated = event.truncated;
                        if (event.type === "done" || event.type === "error") {
                            diagramRequest.current = null;
                            setBusy(false);
                            if (event.type === "done") setInfo(prev => ({...prev, tables:event.tables, size:event.size}));
                            setDiagram({...pending, error:event.message});
                        }
                    } else if (event.type === "columns") {
                        setResults(prev => [...prev, {columns: event.columns, rows: []}]);
                    } else if (event.type === "rows" || event.type === "summary") {
                        setResults(prev => prev.map((r, i) => i < prev.length - 1 ? r :
                            {...r, ...event, rows: event.rows ? [...r.rows, ...event.rows] : r.rows}));
                    } else if (event.type === "done" || event.type === "error") {
                        setBusy(false);
                        setStatus("Online");
                        setHistory(items => items.map(item => item.pending
                            ? {...item, pending: false, error: event.message, ms: event.ms}
                            : item));
                        if (event.type === "done") setInfo(event);
                        else setError(event.message);
                    }
                };
            } catch (e) {
                if (e.response?.status === 410) setStatus("Phiên đã hết hạn hoặc bị xóa");
                else reconnect();
            }
        }
        start();
        return () => {
            stopped = true;
            clearTimeout(retry);
            socket.current?.close();
        };
    }, [id]);

    function send(type, text) {
        if (socket.current?.readyState !== WebSocket.OPEN || !ready || (busy && type !== "cancel")) return;
        if (type === "reset") setShowMap(false);
        if (type !== "cancel") {
            setError("");
            setResults([]);
            setBusy(true);
        }
        const frame = JSON.stringify({type, sql: text});
        if (new Blob([frame]).size > 1000000) {
            setBusy(false);
            return setError("Dữ liệu gửi vượt quá 1 MB.");
        }
        socket.current.send(frame);
        if (type === "execute") {
            const entry = {sql: text, time: Date.now(), pending: true};
            setHistory(items => [entry, ...items.filter(item => item.sql !== text)].slice(0, 15));
        }
    }
    function run() {
        const instance = editor.current;
        const text = instance?.getModel()?.getValueInRange(instance.getSelection()) || sql;
        if (!text.trim()) return;
        if (new Blob([text]).size > 900000) return setError("SQL vượt quá 900 KB.");
        send("execute", text);
    }
    function openDiagram() {
        if (busy || socket.current?.readyState !== WebSocket.OPEN) return;
        if (window.innerWidth <= 740) showSidebar(false);
        diagramRequest.current = {keys: []};
        setDiagram({loading: true});
        setShowMap(true);
        setBusy(true);
        socket.current.send(JSON.stringify({type: "foreign_keys"}));
    }
    function add(text) {
        setShowMap(false);
        choose(tabs.length);
        setTabs([...tabs, text]);
    }
    function edit(text) {
        setTabs(prev => prev.map((v, i) => i === tab ? text : v));
    }

    if (!ready) return <div className="pg-wait"><Database sx={{fontSize: 40}}/><h2>{status}</h2><Link to="/playground">Về DB Playground</Link></div>;

    return <div className="pg-work">
        <header className="pg-bar">
            <Link to="/playground"><ArrowLeft sx={{fontSize: 18}}/><b>DB Playground</b></Link>
            <span className="pg-name">/ {session.name}</span>
            <span className="pg-success">● Online</span><span className="pg-spacer"/>
            <Timer until={session.until}/>
            {capabilities.export !== false && <button title="Tải database" onClick={() => download(id, engineInfo.exportFilename).catch(() => setError("Không thể tải. Hãy kết thúc giao dịch đang mở và thử lại."))}>
                <Download sx={{fontSize: 17}}/><span>Xuất .{exportExt}</span>
            </button>}
            <IconThemeToggle/>
        </header>
        {warning && <div className="pg-error" role="alert">Còn dưới 5 phút. Hãy xuất file .{exportExt} trước khi dữ liệu bị xóa.</div>}
        <div className="pg-panes">
            {sidebar && <aside>
                <div className="pg-bar"><Database sx={{fontSize: 18}}/><b>{engineInfo.displayName}</b><span className="pg-spacer"/>{Math.ceil(info.size / 1024) || 0} KB</div>
                <div className="pg-tree">
                    {capabilities.diagram !== false && <button className="pg-diagram-button" disabled={busy} onClick={openDiagram}>
                        <AccountTreeOutlined sx={{fontSize:17}}/> Diagram
                    </button>}
                    <small>BẢNG VÀ VIEW {info.tables?.length}</small>
                    {info.tables?.map((t, i) => <details key={t.name} open={i < 2}>
                        <summary><Table2 sx={{fontSize: 15}}/> {t.name}
                            <button title="Mở truy vấn xem dữ liệu" onClick={e => {
                                e.preventDefault();
                                add(`SELECT * FROM ${quoteIdent(t.name, engineInfo.quoteChar)} LIMIT 100;`);
                            }}><FileCode2 sx={{fontSize: 15}}/></button></summary>
                        {t.columns.map(([name, type, pk]) => <div className="pg-row" key={name}>
                            {pk ? <KeyRound sx={{color:"#d99415",fontSize:14}}/> : <span>‣</span>}{name}<span className="pg-spacer"/><small>{type}</small>
                        </div>)}
                    </details>)}
                    {!info.tables?.length && <p>Chạy CREATE TABLE để tạo bảng đầu tiên.</p>}
                </div>
                {capabilities.reset !== false && <button disabled={busy} onClick={() => window.confirm("Xóa thay đổi và khôi phục dữ liệu ban đầu?") && send("reset")}><RotateCcw sx={{fontSize: 15}}/>Khôi phục dữ liệu</button>}
            </aside>}
            <main className={showMap ? "pg-query-hidden" : ""} style={{"--split": height + "%"}}>
                <div className="pg-bar pg-tabs">
                    <button title="Danh sách bảng" onClick={() => showSidebar(!sidebar)}><PanelLeft sx={{fontSize: 16}}/></button>
                    {tabs.map((_, i) => <div className={!showMap && tab === i ? "selected" : ""} key={i}>
                        <button onClick={() => {
                            setShowMap(false);
                            choose(i);
                        }}><FileCode2 sx={{fontSize: 15}}/>Query {i + 1}</button>
                        {tabs.length > 1 && <button title="Đóng tab" onClick={() => {
                            if (tabs[i] && !window.confirm("Đóng tab và bỏ nội dung SQL?")) return;
                            setTabs(tabs.filter((_, j) => j !== i));
                            choose(Math.max(0, tab - Number(i <= tab)));
                        }}><X sx={{fontSize: 13}}/></button>}
                    </div>)}
                    {diagram && <div ref={diagramTab} className={showMap ? "selected" : ""}>
                        <button onClick={openDiagram} disabled={busy}><AccountTreeOutlined sx={{fontSize:16}}/>Diagram</button>
                        <button title="Đóng Diagram" disabled={diagram.loading} onClick={() => {
                            setShowMap(false);
                            setDiagram(null);
                        }}><X sx={{fontSize:13}}/></button>
                    </div>}
                    <button title="Thêm tab" onClick={() => add("")}><Plus sx={{fontSize: 17}}/></button>
                </div>
                {showMap && (diagram.loading ? <div className="pg-empty">Đang đọc schema…</div> :
                    diagram.error ? <div className="pg-error" role="alert">{diagram.error}</div> : <>
                        {(diagram.truncated || info.tables.length >= 100) && <div className="pg-error">Sơ đồ hiển thị tối đa 100 bảng và 1.000 liên kết.</div>}
                        <SchemaDiagram tables={info.tables} keys={diagram.keys}/>
                    </>)}
                <div className="pg-editor" onKeyDownCapture={e => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!busy) run();
                    }
                }}>
                    <Editor language="sql" value={sql} onChange={edit} theme={dark ? "vs-dark" : "light"}
                        loading={<textarea aria-label="SQL" value={sql} onChange={e => edit(e.target.value)}/>}
                        onMount={instance => {
                            editor.current = instance;
                        }}
                        options={{minimap:{enabled:false}, automaticLayout:true, fontSize:15, lineHeight:25, padding:{top:14}, scrollBeyondLastLine:false, wordWrap:"on"}}/>
                </div>
                <div className="pg-bar pg-actions">
                    <input ref={upload} hidden type="file" accept=".sql" onChange={async e => {
                        const file = e.target.files[0];
                        e.target.value = "";
                        if (!file) return;
                        if (file.size > 900000) return setError("Tệp vượt quá 900 KB.");
                        add(await file.text());
                    }}/>
                    <button onClick={() => upload.current.click()} title="Mở tệp SQL"><Upload sx={{fontSize: 16}}/><span>Mở .sql</span></button>
                    <QueryHistory items={history} dark={dark} onOpen={add}/>
                    <span className="pg-spacer"/>
                    {busy && !diagram?.loading ? <button className="pg-stop" onClick={() => send("cancel")}><Square sx={{fontSize: 14}}/>Dừng</button> :
                        <button className="pg-run" disabled={busy} onClick={run}><Play sx={{fontSize: 15}} fill="currentColor"/>Chạy SQL <kbd>Ctrl ↵</kbd></button>}
                </div>
                <div className="pg-drag" onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e => {
                    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                    const box = e.currentTarget.parentNode.getBoundingClientRect();
                    resize(Math.max(20, Math.min(72, 100 * (e.clientY - box.top) / box.height)));
                }}/>
                <Output key={busy ? "running" : "finished"} results={results} busy={busy} error={error} ms={info.ms}/>
            </main>
        </div>
    </div>;
}
