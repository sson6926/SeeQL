import {Suspense, useEffect, useMemo, useRef, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Alert, Box, Button, CircularProgress, Collapse, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {
    AccountTreeOutlined,
    Close,
    DescriptionOutlined,
    StorageOutlined
} from "@mui/icons-material";
import {PanelLeftCloseIcon} from "@animateicons/react/lucide/panel-left-close-icon";
import {PanelLeftOpenIcon} from "@animateicons/react/lucide/panel-left-open-icon";
import {PlayIcon} from "@animateicons/react/lucide/play-icon";
import {PlusIcon} from "@animateicons/react/lucide/plus-icon";
import {SquareStopIcon} from "@animateicons/react/lucide/square-stop-icon";
import {UploadIcon} from "@animateicons/react/lucide/upload-icon";
import {PLAYGROUND_MAX_SQL_BYTES} from "@constants/playgroundConstants.js";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {AnimatedDatabaseIcon} from "@ui/icon/AnimatedDatabaseIcon.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {usePlaygroundSession} from "./usePlaygroundSession.js";
import {HoverAnimatedButton, HoverAnimatedIconButton} from "./components/HoverAnimatedButton.jsx";
import {QueryHistoryDrawer} from "./components/QueryHistoryDrawer.jsx";
import {SavedQueriesDrawer} from "./components/SavedQueriesDrawer.jsx";
import {SchemaSidebar} from "./components/SchemaSidebar.jsx";
import {WorkspaceHeader} from "./components/WorkspaceHeader.jsx";
import {WorkspaceOutputPanel} from "./components/WorkspaceOutputPanel.jsx";
import "./workspace.css";

const DeleteConfirmDialog = lazyNamed(
    () => import("@ui/modal/DeleteConfirmDialog.jsx"),
    "DeleteConfirmDialog"
);
const SchemaDiagram = lazyNamed(
    () => import("./components/SchemaDiagram.jsx"),
    "SchemaDiagram"
);

export const PlaygroundWorkspace = ({id}) => {
    const theme = useTheme();
    const uploadRef = useRef(null);
    const diagramTabRef = useRef(null);
    const closeTimerRef = useRef(null);
    const [confirmState, setConfirmState] = useState(null);
    const [closingTabIdx, setClosingTabIdx] = useState(null);

    const {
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
    } = usePlaygroundSession(id);

    useDocumentTitle(session?.name ? `${session.name} - DB Playground` : "DB Playground");

    useEffect(() => {
        if (showDiagram) {
            diagramTabRef.current?.scrollIntoView({block: "nearest", inline: "nearest"});
        }
    }, [showDiagram, isReady]);

    useEffect(() => () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
        }
    }, []);

    const themeVars = useMemo(() => ({
        "--pg-bg": theme.palette.background.default,
        "--pg-paper": theme.palette.background.paper,
        "--pg-ink": theme.palette.text.primary,
        "--pg-muted": theme.palette.text.secondary,
        "--pg-line": theme.palette.divider,
        "--pg-primary": theme.palette.primary.main,
        "--pg-tint": alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.16 : 0.08),
        "--pg-hover": theme.palette.action.hover
    }), [theme]);

    const handleUploadSqlFile = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        if (file.size > PLAYGROUND_MAX_SQL_BYTES) {
            setErrorMessage("Tệp vượt quá 900 KB.");
            return;
        }
        addTab(await file.text());
    };

    const animateRemoveTab = (index) => {
        if (closingTabIdx !== null) return;
        setClosingTabIdx(index);
        closeTimerRef.current = setTimeout(() => {
            removeTab(index);
            setClosingTabIdx(null);
            closeTimerRef.current = null;
        }, 170);
    };

    const handleRequestCloseTab = (index) => {
        if (!tabs[index]) {
            animateRemoveTab(index);
            return;
        }
        setConfirmState({type: "closeTab", index});
    };

    if (!isReady) {
        const isTerminalStatus = status.includes("hết hạn") || status.includes("Không thể");
        return (
            <Stack
                spacing={2}
                sx={{
                    height: "100dvh",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "background.default",
                    color: "text.secondary",
                    px: 2,
                    textAlign: "center"
                }}
            >
                {isTerminalStatus ? (
                    <StorageOutlined sx={{fontSize: 42, color: "text.disabled"}} />
                ) : (
                    <AnimatedDatabaseIcon size={46} sx={{color: "primary.main"}} />
                )}
                <Typography variant="h6" sx={{fontWeight: 700, color: "text.primary"}}>
                    {status}
                </Typography>
                <Button component={RouterLink} to={PLAYGROUND_PATHS.ROOT} variant="outlined" size="small">
                    Về DB Playground
                </Button>
            </Stack>
        );
    }

    return (
        <Box className="pg-workspace" style={themeVars}>
            <WorkspaceHeader
                session={session}
                exportExt={exportExt}
                canExport={capabilities.export !== false}
                onExport={handleExportDatabase}
            />

            {isExpiringWarning && (
                <Alert severity="warning" sx={{borderRadius: 0, py: 0.5, flexShrink: 0}}>
                    Còn dưới 5 phút. Hãy xuất file .{exportExt} trước khi dữ liệu bị xóa.
                </Alert>
            )}

            {idleWarning && (
                <Alert
                    severity="warning"
                    sx={{borderRadius: 0, py: 0.5, flexShrink: 0}}
                    action={
                        <Button color="inherit" size="small" variant="outlined" onClick={acknowledgeIdle}>
                            Tiếp tục sử dụng
                        </Button>
                    }
                >
                    Phiên sắp tự dừng do không hoạt động để tiết kiệm thời gian sử dụng tháng.
                </Alert>
            )}

            <Box className="pg-panes">
                <Box
                    className={`pg-sidebar-backdrop${isSidebarOpen ? " pg-sidebar-backdrop-open" : ""}`}
                    onClick={toggleSidebar}
                />
                <SchemaSidebar
                    isOpen={isSidebarOpen}
                    engineInfo={engineInfo}
                    info={info}
                    isBusy={isBusy}
                    canDiagram={capabilities.diagram !== false}
                    canReset={capabilities.reset !== false}
                    onOpenDiagram={openDiagram}
                    onQuickSelectTable={addTab}
                    onRequestReset={() => setConfirmState({type: "reset"})}
                />

                <Box
                    component="main"
                    className={`pg-pane-main${showDiagram ? " pg-query-hidden" : ""}`}
                    style={{"--split": `${splitHeight}%`}}
                >
                    <Box
                        sx={{
                            height: 42,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            alignItems: "center",
                            overflowX: "auto",
                            overflowY: "hidden",
                            flexShrink: 0
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                height: "100%",
                                px: 0.75,
                                borderRight: "1px solid",
                                borderColor: "divider",
                                flexShrink: 0
                            }}
                        >
                            <Tooltip title={isSidebarOpen ? "Ẩn danh sách bảng" : "Hiện danh sách bảng"}>
                                <HoverAnimatedIconButton
                                    size="small"
                                    icon={isSidebarOpen ? PanelLeftCloseIcon : PanelLeftOpenIcon}
                                    iconSize={17}
                                    onClick={toggleSidebar}
                                    sx={{
                                        color: isSidebarOpen ? "primary.main" : "text.secondary",
                                        transition: "color 0.16s ease, background-color 0.16s ease"
                                    }}
                                />
                            </Tooltip>
                        </Box>

                        {tabs.map((_, idx) => {
                            const isSelected = !showDiagram && activeTab === idx;
                            const canClose = tabs.length > 1;
                            const isClosing = closingTabIdx === idx;
                            return (
                                <Stack
                                    key={idx}
                                    direction="row"
                                    className={`pg-tab-item${isClosing ? " pg-tab-closing" : ""}`}
                                    sx={{
                                        alignItems: "center",
                                        height: "100%",
                                        borderRight: "1px solid",
                                        borderColor: "divider",
                                        backgroundColor: isSelected ? "var(--pg-tint)" : "transparent",
                                        boxShadow: isSelected ? "inset 0 -2px 0 var(--pg-primary)" : "none",
                                        flexShrink: 0,
                                        "&:hover": {
                                            backgroundColor: isSelected ? "var(--pg-tint)" : "action.hover"
                                        }
                                    }}
                                >
                                    <Button
                                        size="small"
                                        color={isSelected ? "primary" : "inherit"}
                                        startIcon={<DescriptionOutlined sx={{fontSize: 15}} />}
                                        onClick={() => selectTab(idx)}
                                        sx={{
                                            height: "100%",
                                            minHeight: "100%",
                                            borderRadius: 0,
                                            pl: 1.5,
                                            pr: canClose ? 0.5 : 1.5,
                                            fontSize: "0.8125rem",
                                            fontWeight: isSelected ? 600 : 500,
                                            color: isSelected ? "primary.main" : "text.secondary",
                                            "&:hover": {backgroundColor: "transparent"}
                                        }}
                                    >
                                        Query {idx + 1}
                                    </Button>
                                    {canClose && (
                                        <Tooltip title="Đóng tab">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleRequestCloseTab(idx)}
                                                sx={{
                                                    mr: 0.5,
                                                    p: 0.35,
                                                    borderRadius: 1,
                                                    color: "text.secondary",
                                                    "&:hover": {color: "text.primary", backgroundColor: "action.selected"}
                                                }}
                                            >
                                                <Close sx={{fontSize: 14}} />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                </Stack>
                            );
                        })}

                        <Collapse
                            orientation="horizontal"
                            in={Boolean(diagram)}
                            timeout={180}
                            unmountOnExit
                            sx={{
                                height: "100%",
                                flexShrink: 0,
                                "& .MuiCollapse-wrapper, & .MuiCollapse-wrapperInner": {
                                    height: "100%",
                                    display: "flex"
                                }
                            }}
                        >
                            <Stack
                                ref={diagramTabRef}
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    height: "100%",
                                    borderRight: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: showDiagram ? "var(--pg-tint)" : "transparent",
                                    boxShadow: showDiagram ? "inset 0 -2px 0 var(--pg-primary)" : "none",
                                    transition: "background-color 0.14s ease",
                                    flexShrink: 0,
                                    "&:hover": {
                                        backgroundColor: showDiagram ? "var(--pg-tint)" : "action.hover"
                                    }
                                }}
                            >
                                <Button
                                    size="small"
                                    disabled={isBusy}
                                    color={showDiagram ? "primary" : "inherit"}
                                    startIcon={<AccountTreeOutlined sx={{fontSize: 16}} />}
                                    onClick={openDiagram}
                                    sx={{
                                        height: "100%",
                                        minHeight: "100%",
                                        borderRadius: 0,
                                        pl: 1.5,
                                        pr: 0.5,
                                        fontSize: "0.8125rem",
                                        fontWeight: showDiagram ? 600 : 500,
                                        color: showDiagram ? "primary.main" : "text.secondary",
                                        "&:hover": {backgroundColor: "transparent"}
                                    }}
                                >
                                    Diagram
                                </Button>
                                <Tooltip title="Đóng Diagram">
                                    <span>
                                        <IconButton
                                            size="small"
                                            disabled={Boolean(diagram?.loading)}
                                            onClick={closeDiagram}
                                            sx={{
                                                mr: 0.5,
                                                p: 0.35,
                                                borderRadius: 1,
                                                color: "text.secondary",
                                                "&:hover": {color: "text.primary", backgroundColor: "action.selected"}
                                            }}
                                        >
                                            <Close sx={{fontSize: 14}} />
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            </Stack>
                        </Collapse>

                        <Tooltip title="Thêm tab">
                            <HoverAnimatedIconButton
                                size="small"
                                icon={PlusIcon}
                                iconSize={17}
                                onClick={() => addTab("")}
                                sx={{mx: 0.75}}
                            />
                        </Tooltip>
                    </Box>

                    {showDiagram && (
                        <Box className="pg-panel-enter" sx={{display: "flex", flexDirection: "column", flex: 1, minHeight: 0}}>
                            {diagram?.loading ? (
                                <Stack spacing={1.5} sx={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                                    <AnimatedDatabaseIcon size={34} sx={{color: "primary.main"}} />
                                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                                        Đang đọc schema…
                                    </Typography>
                                </Stack>
                            ) : diagram?.error ? (
                                <Alert severity="error" sx={{m: 2, borderRadius: 1.5}}>
                                    {diagram.error}
                                </Alert>
                            ) : (
                                <>
                                    {(diagram.truncated || (info.tables?.length ?? 0) >= 100) && (
                                        <Alert severity="warning" sx={{borderRadius: 0, py: 0.5, flexShrink: 0}}>
                                            Sơ đồ hiển thị tối đa 100 bảng và 1.000 liên kết.
                                        </Alert>
                                    )}
                                    <Suspense
                                        fallback={(
                                            <Stack spacing={1.5} sx={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                                                <CircularProgress size={26} />
                                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                    Đang tải sơ đồ…
                                                </Typography>
                                            </Stack>
                                        )}
                                    >
                                        <SchemaDiagram tables={info.tables || []} keys={diagram.keys || []} />
                                    </Suspense>
                                </>
                            )}
                        </Box>
                    )}

                    <Box
                        className="pg-editor-host"
                        onKeyDownCapture={(event) => {
                            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                                event.preventDefault();
                                event.stopPropagation();
                                if (!isBusy) runSql();
                            }
                        }}
                    >
                        <MonacoCodeEditor
                            ref={editorRef}
                            language="sql"
                            height="100%"
                            fontSize={14}
                            value={sql}
                            onChange={editTab}
                            loading={(
                                <textarea
                                    aria-label="SQL"
                                    className="pg-editor-fallback"
                                    value={sql}
                                    onChange={(e) => editTab(e.target.value)}
                                />
                            )}
                            options={{lineHeight: 24, padding: {top: 14, bottom: 14}}}
                        />
                    </Box>

                    <Box
                        className="pg-action-bar"
                        sx={{
                            minHeight: 48,
                            px: 1.5,
                            borderTop: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            flexShrink: 0
                        }}
                    >
                        <input
                            ref={uploadRef}
                            hidden
                            type="file"
                            accept=".sql"
                            onChange={handleUploadSqlFile}
                        />
                        <Tooltip title="Mở tệp SQL">
                            <HoverAnimatedButton
                                size="small"
                                color="inherit"
                                icon={UploadIcon}
                                iconSize={16}
                                onClick={() => uploadRef.current?.click()}
                                sx={{color: "text.secondary"}}
                            >
                                <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                                    Mở .sql
                                </Box>
                            </HoverAnimatedButton>
                        </Tooltip>

                        <QueryHistoryDrawer items={history} onOpen={addTab} />

                        <SavedQueriesDrawer
                            currentSql={sql}
                            engineId={session?.engine}
                            datasetKey={session?.dataset}
                            onOpen={addTab}
                        />

                        <Box sx={{flex: 1}} />

                        {isBusy && !diagram?.loading ? (
                            <HoverAnimatedButton
                                size="small"
                                variant="contained"
                                color="error"
                                icon={SquareStopIcon}
                                iconSize={16}
                                onClick={() => sendCommand("cancel")}
                            >
                                Dừng
                            </HoverAnimatedButton>
                        ) : (
                            <HoverAnimatedButton
                                size="small"
                                variant="contained"
                                disabled={isBusy}
                                icon={PlayIcon}
                                iconSize={16}
                                onClick={runSql}
                            >
                                Chạy SQL
                                <Box
                                    component="kbd"
                                    sx={{
                                        ml: 1,
                                        fontSize: "0.7rem",
                                        opacity: 0.85,
                                        fontFamily: "inherit",
                                        display: {xs: "none", sm: "inline"}
                                    }}
                                >
                                    Ctrl ↵
                                </Box>
                            </HoverAnimatedButton>
                        )}
                    </Box>

                    <Box
                        className="pg-drag-handle"
                        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
                        onPointerMove={(event) => {
                            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                            const box = event.currentTarget.parentNode.getBoundingClientRect();
                            setSplitHeight(Math.max(20, Math.min(72, (100 * (event.clientY - box.top)) / box.height)));
                        }}
                    />

                    <WorkspaceOutputPanel
                        key={isBusy ? "running" : "finished"}
                        results={results}
                        isBusy={isBusy}
                        errorMessage={errorMessage}
                        ms={info.ms}
                    />
                </Box>
            </Box>

            <Suspense fallback={null}>
                {confirmState?.type === "reset" && (
                    <DeleteConfirmDialog
                        open
                        onClose={() => setConfirmState(null)}
                        onConfirm={() => sendCommand("reset")}
                        title="Khôi phục dữ liệu ban đầu?"
                        description="Toàn bộ thay đổi hiện tại trong database sẽ bị xóa và khôi phục về dữ liệu khởi tạo ban đầu."
                        confirmText="Khôi phục"
                        cancelText="Hủy"
                    />
                )}
                {confirmState?.type === "closeTab" && (
                    <DeleteConfirmDialog
                        open
                        onClose={() => setConfirmState(null)}
                        onConfirm={() => animateRemoveTab(confirmState.index)}
                        title={`Đóng Query ${confirmState.index + 1}?`}
                        description="Nội dung SQL đang viết trong tab này sẽ bị bỏ và không thể hoàn tác."
                        confirmText="Đóng tab"
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};
