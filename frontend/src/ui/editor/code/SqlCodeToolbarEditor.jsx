import {useState, useRef, useEffect} from "react";
import {Box, Card, Divider} from "@mui/material";
import {Fullscreen, FullscreenExit, Redo, Undo} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {ShortcutTooltip} from "@ui/tooltip/ShortcutTooltip.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {EditorZoomControls} from "@ui/editor/markdown/EditorZoomControls.jsx";

export const SqlCodeToolbarEditor = ({
    value = "",
    onChange,
    height = 360,
    readOnly = false,
    defaultFontSize = 14,
    showControls = true,
    sx = {},
    ...props
}) => {
    const [fontSize, setFontSize] = useState(defaultFontSize);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const editorRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isFullscreen) {
                setIsFullscreen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isFullscreen]);

    const handleZoomIn = () => setFontSize((prev) => Math.min(prev + 2, 28));
    const handleZoomOut = () => setFontSize((prev) => Math.max(prev - 2, 10));
    const handleResetZoom = () => setFontSize(14);
    const handleToggleFullscreen = () => setIsFullscreen((prev) => !prev);

    const handleUndo = () => {
        if (editorRef.current) {
            editorRef.current.trigger("toolbar", "undo", null);
            editorRef.current.focus();
        }
    };

    const handleRedo = () => {
        if (editorRef.current) {
            editorRef.current.trigger("toolbar", "redo", null);
            editorRef.current.focus();
        }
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

    const editorHeight = isFullscreen ? "calc(100vh - 56px)" : height;

    return (
        <Card
            elevation={0}
            sx={{
                backgroundColor: "background.paper",
                backgroundImage: "none",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                ...fullscreenStyles,
                ...sx
            }}
            {...props}
        >
            {showControls && (
                <Box
                    sx={{
                        px: 1.5,
                        py: 0.75,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "action.hover",
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                        <TooltipButton
                            title="Hoàn tác (Ctrl + Z)"
                            onClick={handleUndo}
                            sx={{
                                minWidth: 28,
                                width: 28,
                                height: 28,
                                p: 0,
                                borderRadius: 1,
                                color: "text.primary",
                                "&:hover": {
                                    backgroundColor: "background.paper"
                                }
                            }}
                        >
                            <Undo sx={{fontSize: 18}} />
                        </TooltipButton>
                        <TooltipButton
                            title="Làm lại (Ctrl + Y)"
                            onClick={handleRedo}
                            sx={{
                                minWidth: 28,
                                width: 28,
                                height: 28,
                                p: 0,
                                borderRadius: 1,
                                color: "text.primary",
                                "&:hover": {
                                    backgroundColor: "background.paper"
                                }
                            }}
                        >
                            <Redo sx={{fontSize: 18}} />
                        </TooltipButton>
                    </Box>

                    <Divider orientation="vertical" flexItem sx={{mx: 0.25, height: 18, alignSelf: "center"}} />

                    <EditorZoomControls
                        fontSize={fontSize}
                        onZoomIn={handleZoomIn}
                        onZoomOut={handleZoomOut}
                        onResetZoom={handleResetZoom}
                    />

                    <Box sx={{flex: 1}} />

                    <ShortcutTooltip
                        title="Phím tắt trình soạn mã"
                        items={[
                            {keys: ["Ctrl", "+", "Z", "/", "Y"], label: "Hoàn tác / Làm lại"},
                            {keys: ["Esc"], label: "Thoát toàn màn hình"}
                        ]}
                        triggerSx={{mr: 0.5}}
                    />

                    <TooltipButton
                        title={isFullscreen ? "Thu nhỏ (Esc)" : "Phóng to toàn màn hình"}
                        onClick={handleToggleFullscreen}
                        sx={{
                            minWidth: 28,
                            width: 28,
                            height: 28,
                            p: 0,
                            borderRadius: 1,
                            color: "text.secondary",
                            "&:hover": {color: "text.primary", backgroundColor: "background.paper"}
                        }}
                    >
                        {isFullscreen ? <FullscreenExit sx={{fontSize: 18}} /> : <Fullscreen sx={{fontSize: 18}} />}
                    </TooltipButton>
                </Box>
            )}

            <Box
                sx={{
                    flex: height === "100%" ? 1 : "none",
                    minHeight: height === "100%" ? 220 : 0,
                    height: height === "100%" ? "auto" : editorHeight,
                    position: "relative"
                }}
            >
                <MonacoCodeEditor
                    ref={editorRef}
                    height={height === "100%" ? "100%" : editorHeight}
                    fontSize={fontSize}
                    value={value}
                    onChange={onChange}
                    language="sql"
                    readOnly={readOnly}
                    sx={height === "100%" ? {position: "absolute", inset: 0, height: "100%"} : {height: editorHeight}}
                />
            </Box>
        </Card>
    );
};
