import {useEffect, useRef, useState} from "react";
import {
    PLAYGROUND_FALLBACK_ENGINE,
    PLAYGROUND_MAX_FRAME_BYTES,
    PLAYGROUND_MAX_HISTORY_ITEMS,
    PLAYGROUND_MAX_SQL_BYTES
} from "@constants/playgroundConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useMobileMode} from "@hooks/useMobileMode.js";
import {connectPlaygroundSocket, downloadPlaygroundExport} from "@services/playgroundService.js";

const readStoredTabs = (id) => {
    try {
        const raw = sessionStorage.getItem(id);
        const parsed = JSON.parse(raw || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const usePlaygroundSession = (id) => {
    const {isMobileMode} = useMobileMode("md");
    const {showWarning} = useAppSnackbar();

    const socketRef = useRef(null);
    const editorRef = useRef(null);
    const diagramRequestRef = useRef(null);
    const lastActivitySentRef = useRef(0);

    const [session, setSession] = useState(null);
    const [status, setStatus] = useState("Đang kết nối…");
    const [isBusy, setIsBusy] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [results, setResults] = useState([]);
    const [info, setInfo] = useState({});
    const [isExpiringWarning, setIsExpiringWarning] = useState(false);
    const [idleWarning, setIdleWarning] = useState(null);
    const [sidebarState, setSidebarState] = useState({mobile: isMobileMode, open: !isMobileMode});
    const [tabs, setTabs] = useState(() => readStoredTabs(id));
    const [activeTab, setActiveTab] = useState(0);
    const [history, setHistory] = useState([]);
    const [diagram, setDiagram] = useState(null);
    const [showDiagram, setShowDiagram] = useState(false);
    const [splitHeight, setSplitHeight] = useState(48);

    const isSidebarOpen = sidebarState.mobile === isMobileMode ? sidebarState.open : !isMobileMode;
    const isReady = status === "Online";
    const sql = tabs[activeTab] || "";
    const engineInfo = session?.engineInfo || PLAYGROUND_FALLBACK_ENGINE;
    const exportExt = engineInfo.exportFormat || "db";
    const capabilities = engineInfo.capabilities || PLAYGROUND_FALLBACK_ENGINE.capabilities;

    const toggleSidebar = () => {
        setSidebarState({mobile: isMobileMode, open: !isSidebarOpen});
    };

    const setSidebarOpen = (open) => {
        setSidebarState({mobile: isMobileMode, open});
    };

    useEffect(() => {
        try {
            if (tabs.length) {
                sessionStorage.setItem(id, JSON.stringify(tabs));
            }
        } catch {
            showWarning("Trình duyệt không còn chỗ lưu các tab SQL.", {preventDuplicate: true});
        }
    }, [id, tabs, showWarning]);

    useEffect(() => {
        let stopped = false;
        let retryTimer = null;
        let attempts = 0;

        const reconnect = () => {
            if (stopped) return;
            setHistory((items) => items.map((item) => (
                item.pending ? {...item, pending: false, error: "Mất kết nối khi đang chạy."} : item
            )));
            diagramRequestRef.current = null;
            setShowDiagram(false);
            setStatus("Đang kết nối lại…");
            setIsBusy(false);
            retryTimer = setTimeout(startConnection, Math.min(8000, 1000 * 2 ** attempts++));
        };

        async function startConnection() {
            try {
                const ws = await connectPlaygroundSocket(id);
                if (stopped) {
                    ws.close();
                    return;
                }
                socketRef.current = ws;
                ws.onclose = (event) => {
                    if (stopped) return;
                    if (event.code === 4410) setStatus("Phiên đã hết hạn hoặc bị xóa");
                    else if (event.code !== 4500) reconnect();
                };
                ws.onmessage = ({data}) => {
                    const event = JSON.parse(data);
                    if (event.type === "session") {
                        attempts = 0;
                        const meta = event.engineInfo || PLAYGROUND_FALLBACK_ENGINE;
                        const expiresMs = event.expiresAt ? Date.parse(event.expiresAt) : NaN;
                        const serverMs = event.serverTime ? Date.parse(event.serverTime) : Date.now();
                        setSession({
                            ...event,
                            engineInfo: meta,
                            until: Number.isFinite(expiresMs) ? Date.now() + (expiresMs - serverMs) : null
                        });
                        setStatus(
                            event.status === "READY"
                                ? "Đang đọc schema…"
                                : event.status === "FAILED"
                                    ? (event.failureMessage
                                        ? `Không thể khởi tạo database: ${event.failureMessage}`
                                        : "Không thể khởi tạo database")
                                    : `Đang khởi tạo ${meta.displayName}…`
                        );
                        const initialSql = event.exampleSql ?? "";
                        setTabs((prev) => (prev.length ? prev : [initialSql]));
                    } else if (event.type === "extended") {
                        const expiresMs = Date.parse(event.expiresAt);
                        const serverMs = event.serverTime ? Date.parse(event.serverTime) : Date.now();
                        setSession((prev) => ({
                            ...prev,
                            expiresAt: event.expiresAt,
                            until: Number.isFinite(expiresMs) ? Date.now() + (expiresMs - serverMs) : prev?.until
                        }));
                        setIsExpiringWarning(false);
                    } else if (event.type === "expiring") {
                        setIsExpiringWarning(true);
                    } else if (event.type === "idle_warning") {
                        const stopMs = event.stopAt ? Date.parse(event.stopAt) : NaN;
                        const serverMs = event.serverTime ? Date.parse(event.serverTime) : Date.now();
                        setIdleWarning({
                            stopAt: Number.isFinite(stopMs) ? Date.now() + (stopMs - serverMs) : null
                        });
                    } else if (diagramRequestRef.current) {
                        const pending = diagramRequestRef.current;
                        if (event.type === "rows") pending.keys.push(...event.rows);
                        if (event.type === "summary") pending.truncated = event.truncated;
                        if (event.type === "done" || event.type === "error") {
                            diagramRequestRef.current = null;
                            setIsBusy(false);
                            if (event.type === "done") {
                                setInfo((prev) => ({...prev, tables: event.tables, size: event.size}));
                            }
                            setDiagram({...pending, error: event.message});
                        }
                    } else if (event.type === "columns") {
                        setResults((prev) => [...prev, {columns: event.columns, rows: []}]);
                    } else if (event.type === "rows" || event.type === "summary") {
                        setResults((prev) => prev.map((row, idx) => (
                            idx < prev.length - 1
                                ? row
                                : {...row, ...event, rows: event.rows ? [...row.rows, ...event.rows] : row.rows}
                        )));
                    } else if (event.type === "done" || event.type === "error") {
                        setIsBusy(false);
                        setStatus("Online");
                        setHistory((items) => items.map((item) => (
                            item.pending
                                ? {...item, pending: false, error: event.message, ms: event.ms}
                                : item
                        )));
                        if (event.type === "done") setInfo(event);
                        else setErrorMessage(event.message);
                    }
                };
            } catch (err) {
                if (err.response?.status === 410) setStatus("Phiên đã hết hạn hoặc bị xóa");
                else reconnect();
            }
        }

        startConnection();

        return () => {
            stopped = true;
            clearTimeout(retryTimer);
            socketRef.current?.close();
        };
    }, [id]);

    const sendActivity = (force = false) => {
        if (socketRef.current?.readyState !== WebSocket.OPEN) return;
        if (!force && document.visibilityState !== "visible") return;
        const now = Date.now();
        if (!force && now - lastActivitySentRef.current < 60000) return;
        lastActivitySentRef.current = now;
        socketRef.current.send(JSON.stringify({type: "activity"}));
        if (force) setIdleWarning(null);
    };

    const acknowledgeIdle = () => {
        sendActivity(true);
    };

    const sendCommand = (type, text) => {
        if (socketRef.current?.readyState !== WebSocket.OPEN || !isReady || (isBusy && type !== "cancel")) {
            return;
        }
        setIdleWarning(null);
        lastActivitySentRef.current = Date.now();
        if (type === "reset") setShowDiagram(false);
        if (type !== "cancel") {
            setErrorMessage("");
            setResults([]);
            setIsBusy(true);
        }
        const frame = JSON.stringify({type, sql: text});
        if (new Blob([frame]).size > PLAYGROUND_MAX_FRAME_BYTES) {
            setIsBusy(false);
            setErrorMessage("Dữ liệu gửi vượt quá 1 MB.");
            return;
        }
        socketRef.current.send(frame);
        if (type === "execute") {
            const entry = {sql: text, time: Date.now(), pending: true};
            setHistory((items) => [entry, ...items.filter((item) => item.sql !== text)].slice(0, PLAYGROUND_MAX_HISTORY_ITEMS));
        }
    };

    const runSql = () => {
        const instance = editorRef.current;
        const selected = instance?.getModel()?.getValueInRange(instance.getSelection());
        const text = selected || sql;
        if (!text.trim()) return;
        if (new Blob([text]).size > PLAYGROUND_MAX_SQL_BYTES) {
            setErrorMessage("SQL vượt quá 900 KB.");
            return;
        }
        sendCommand("execute", text);
    };

    const openDiagram = () => {
        if (isBusy || socketRef.current?.readyState !== WebSocket.OPEN) return;
        setIdleWarning(null);
        lastActivitySentRef.current = Date.now();
        if (isMobileMode) setSidebarOpen(false);
        diagramRequestRef.current = {keys: []};
        setDiagram({loading: true});
        setShowDiagram(true);
        setIsBusy(true);
        socketRef.current.send(JSON.stringify({type: "foreign_keys"}));
    };

    const closeDiagram = () => {
        setShowDiagram(false);
        setDiagram(null);
    };

    const addTab = (text = "") => {
        setShowDiagram(false);
        setActiveTab(tabs.length);
        setTabs((prev) => [...prev, text]);
        sendActivity(false);
    };

    const editTab = (text) => {
        setTabs((prev) => prev.map((value, idx) => (idx === activeTab ? text : value)));
        sendActivity(false);
    };

    const removeTab = (index) => {
        setTabs((prev) => prev.filter((_, idx) => idx !== index));
        setActiveTab((prev) => Math.max(0, prev - Number(index <= prev)));
    };

    const selectTab = (index) => {
        setShowDiagram(false);
        setActiveTab(index);
    };

    const handleExportDatabase = () => {
        downloadPlaygroundExport(id, engineInfo.exportFilename).catch(() => {
            setErrorMessage("Không thể tải. Hãy kết thúc giao dịch đang mở và thử lại.");
        });
    };

    return {
        editorRef,
        session,
        status,
        isReady,
        isBusy,
        errorMessage,
        setErrorMessage,
        results,
        info,
        isExpiringWarning,
        idleWarning,
        acknowledgeIdle,
        isSidebarOpen,
        toggleSidebar,
        tabs,
        activeTab,
        sql,
        history,
        diagram,
        showDiagram,
        splitHeight,
        setSplitHeight,
        engineInfo,
        exportExt,
        capabilities,
        sendCommand,
        runSql,
        openDiagram,
        closeDiagram,
        addTab,
        editTab,
        removeTab,
        selectTab,
        handleExportDatabase
    };
};
