import {useState, useRef, useEffect} from "react";
import {Box, Button, Card, Typography, Divider} from "@mui/material";
import {Fullscreen, FullscreenExit, Lock, PlayArrow, RestartAlt, Terminal} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {EditorZoomControls} from "@ui/editor/markdown/EditorZoomControls.jsx";

export const SqlCodeEditorCard = ({
    value = "",
    onChange,
    onRun,
    onReset,
    height = 360,
    readOnly = false,
    title = "Trình soạn thảo truy vấn SQL",
    defaultFontSize = 14,
    sx = {},
    ...props
}) => {
    const [fontSize, setFontSize] = useState(defaultFontSize);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const editorRef = useRef(null);

    const onRunRef = useRef(onRun);
    onRunRef.current = onRun;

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

    const handleEditorMount = (editor, monaco) => {
        if (!readOnly) {
            editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
                onRunRef.current?.(editor.getValue());
            });
        }
    };

    const handleZoomIn = () => {
        setFontSize((prev) => Math.min(prev + 2, 28));
    };

    const handleZoomOut = () => {
        setFontSize((prev) => Math.max(prev - 2, 10));
    };

    const handleResetZoom = () => {
        setFontSize(14);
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
            <Box
                sx={{
                    px: 2,
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    {readOnly ? (
                        <Lock sx={{fontSize: 18, color: "text.secondary"}} />
                    ) : (
                        <Terminal sx={{fontSize: 18, color: "primary.main"}} />
                    )}
                    <Typography variant="subtitle2" sx={{fontWeight: 700, color: "text.primary"}}>
                        {title}
                    </Typography>
                    {readOnly && (
                        <Box
                            sx={{
                                fontSize: "0.6875rem",
                                fontWeight: 700,
                                px: 1,
                                py: 0.25,
                                borderRadius: 1,
                                backgroundColor: "action.hover",
                                color: "text.secondary"
                            }}
                        >
                            CHỈ ĐỌC
                        </Box>
                    )}
                </Box>

                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                    <EditorZoomControls
                        fontSize={fontSize}
                        onZoomIn={handleZoomIn}
                        onZoomOut={handleZoomOut}
                        onResetZoom={handleResetZoom}
                    />

                    {!readOnly && (
                        <>
                            <Divider orientation="vertical" flexItem sx={{mx: 0.5, height: 20, alignSelf: "center"}} />

                            {onReset && (
                                <TooltipButton
                                    title="Đặt lại câu lệnh ban đầu"
                                    onClick={onReset}
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                        minWidth: 32,
                                        width: 32,
                                        height: 32,
                                        p: 0,
                                        borderRadius: 1.5,
                                        borderColor: "divider",
                                        color: "text.secondary",
                                        "&:hover": {color: "text.primary", borderColor: "text.secondary"}
                                    }}
                                >
                                    <RestartAlt sx={{fontSize: 18}} />
                                </TooltipButton>
                            )}

                            {onRun && (
                                <TooltipButton
                                    title="Chạy (Ctrl + Enter)"
                                    variant="outlined"
                                    color="primary"
                                    size="small"
                                    startIcon={<PlayArrow sx={{fontSize: 18}} />}
                                    onClick={() => onRun?.(editorRef.current?.getValue() || value)}
                                    sx={{
                                        textTransform: "none",
                                        fontWeight: 600,
                                        borderRadius: 1.5,
                                        px: 1.75,
                                        height: 32
                                    }}
                                >
                                    Chạy
                                </TooltipButton>
                            )}

                            {props.onSubmit && (
                                <Button
                                    variant="contained"
                                    color="success"
                                    size="small"
                                    onClick={() => props.onSubmit?.(editorRef.current?.getValue() || value)}
                                    sx={{
                                        textTransform: "none",
                                        fontWeight: 600,
                                        borderRadius: 1.5,
                                        px: 2,
                                        height: 32,
                                        boxShadow: "none"
                                    }}
                                >
                                    Nộp bài
                                </Button>
                            )}
                        </>
                    )}

                    <TooltipButton
                        title={isFullscreen ? "Thu nhỏ (Thoát toàn màn hình)" : "Phóng to toàn màn hình"}
                        onClick={handleToggleFullscreen}
                        variant="outlined"
                        size="small"
                        sx={{
                            minWidth: 32,
                            width: 32,
                            height: 32,
                            p: 0,
                            borderRadius: 1.5,
                            borderColor: "divider",
                            color: "text.secondary",
                            "&:hover": {color: "text.primary", borderColor: "text.secondary"}
                        }}
                    >
                        {isFullscreen ? <FullscreenExit sx={{fontSize: 18}} /> : <Fullscreen sx={{fontSize: 18}} />}
                    </TooltipButton>
                </Box>
            </Box>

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
