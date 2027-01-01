import {useState, useRef, useEffect} from "react";
import {Box, Card} from "@mui/material";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {SqlCodeEditorToolbar} from "@ui/editor/code/SqlCodeEditorToolbar.jsx";
import {EDITOR_MARKER_OWNER, toMonacoMarkers} from "@ui/editor/code/sqlEditorHelper.js";
import {DEFAULT_EDITOR_PREFERENCES, useUserPreferencesStore} from "@stores/useUserPreferencesStore.js";

const EMPTY_MARKERS = [];

export const SqlCodeEditorCard = ({
    value = "",
    onChange,
    onRun,
    onReset,
    onSubmit,
    height = 360,
    readOnly = false,
    title = "Trình soạn thảo truy vấn SQL",
    defaultFontSize,
    dialect = "",
    onDialectChange,
    supportedDialects = [],
    markers = EMPTY_MARKERS,
    sx = {},
    ...props
}) => {
    const storedFontSize = useUserPreferencesStore((state) => state.preferences.editor.fontSize);
    const updatePreferences = useUserPreferencesStore((state) => state.updatePreferences);
    const fontSize = defaultFontSize ?? storedFontSize;
    const [isFullscreen, setIsFullscreen] = useState(false);
    const editorRef = useRef(null);
    const monacoRef = useRef(null);

    const onRunRef = useRef(onRun);
    useEffect(() => {
        onRunRef.current = onRun;
    }, [onRun]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isFullscreen) {
                setIsFullscreen(false);
            }
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !readOnly) {
                e.preventDefault();
                onRunRef.current?.(editorRef.current?.getValue() || value);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isFullscreen, readOnly, value]);

    useEffect(() => {
        const model = editorRef.current?.getModel();
        const monaco = monacoRef.current;
        if (!model || !monaco) return;
        monaco.editor.setModelMarkers(model, EDITOR_MARKER_OWNER, toMonacoMarkers(markers, monaco));
        if (markers.length > 0) editorRef.current.revealLineInCenter(markers[0].line);
    }, [markers]);

    const handleEditorMount = (editor, monaco) => {
        monacoRef.current = monaco;
        if (!readOnly) {
            editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
                onRunRef.current?.(editor.getValue());
            });
        }
    };

    const handleZoomIn = () => {
        const next = Math.min(fontSize + 2, 28);
        updatePreferences({editor: {fontSize: next}}, {debounceMs: 500});
    };

    const handleZoomOut = () => {
        const next = Math.max(fontSize - 2, 10);
        updatePreferences({editor: {fontSize: next}}, {debounceMs: 500});
    };

    const handleResetZoom = () => {
        updatePreferences({editor: {fontSize: DEFAULT_EDITOR_PREFERENCES.fontSize}}, {debounceMs: 500});
    };

    const handleToggleFullscreen = () => {
        setIsFullscreen((prev) => !prev);
    };

    const fullscreenStyles = isFullscreen
        ? {
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 1500,
            borderRadius: 0,
            boxShadow: "none"
        }
        : {
            borderRadius: 1.5,
            border: "1px solid",
            borderColor: "divider"
        };

    const editorHeight = isFullscreen ? "calc(100vh - 70px)" : height;
    const resolvedSubmit = onSubmit || props.onSubmit;
    const handleRunClick = onRun ? () => onRun(editorRef.current?.getValue() || value) : undefined;
    const handleSubmitClick = resolvedSubmit ? () => resolvedSubmit(editorRef.current?.getValue() || value) : undefined;

    return (
        <Card
            elevation={0}
            sx={{
                backgroundColor: "background.paper",
                backgroundImage: "none",
                display: "flex",
                flexDirection: "column",
                ...fullscreenStyles,
                ...sx
            }}
            {...props}
        >
            <SqlCodeEditorToolbar
                title={title}
                readOnly={readOnly}
                dialectConfig={{dialect, onDialectChange, supportedDialects}}
                zoomConfig={{
                    fontSize,
                    onZoomIn: handleZoomIn,
                    onZoomOut: handleZoomOut,
                    onResetZoom: handleResetZoom
                }}
                actions={{
                    onReset,
                    onRun: handleRunClick,
                    onSubmit: handleSubmitClick
                }}
                fullscreenConfig={{
                    isFullscreen,
                    onToggleFullscreen: handleToggleFullscreen
                }}
            />

            <Box sx={{height: editorHeight, flex: 1, minHeight: 0}}>
                <MonacoCodeEditor
                    ref={editorRef}
                    height="100%"
                    fontSize={fontSize}
                    value={value}
                    onChange={onChange}
                    language="sql"
                    readOnly={readOnly}
                    onMount={handleEditorMount}
                />
            </Box>
        </Card>
    );
};
