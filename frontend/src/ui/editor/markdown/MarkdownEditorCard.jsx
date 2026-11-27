import {useState, useRef, useEffect} from "react";
import {Box, Button, Card} from "@mui/material";
import {EditOutlined, Fullscreen, FullscreenExit, VisibilityOutlined} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {MarkdownEditorToolbar} from "@ui/editor/markdown/MarkdownEditorToolbar.jsx";
import {MarkdownTemplateMenu} from "@ui/editor/markdown/MarkdownTemplateMenu.jsx";
import {toggleFormatting} from "@ui/editor/markdown/markdownHelper.js";
import {alpha} from "@mui/material/styles";

export const MarkdownEditorCard = ({
    value = "",
    onChange,
    height = 480,
    sx = {},
    ...props
}) => {
    const [tab, setTab] = useState("edit");
    const [fontSize, setFontSize] = useState(14);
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

    const handleZoomIn = () => {
        setFontSize((prev) => Math.min(prev + 2, 28));
    };

    const handleZoomOut = () => {
        setFontSize((prev) => Math.max(prev - 2, 10));
    };

    const handleResetZoom = () => {
        setFontSize(14);
    };

    const handleFormat = (formatType) => {
        if (!editorRef.current) return;
        toggleFormatting(editorRef.current, formatType);
    };

    const handleInsertTemplate = (templateContent) => {
        if (!editorRef.current) {
            onChange?.(templateContent);
            return;
        }
        const editor = editorRef.current;
        const selection = editor.getSelection();

        editor.executeEdits("template", [
            {
                range: selection,
                text: templateContent,
                forceMoveMarkers: true
            }
        ]);
        editor.focus();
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

    return (
        <Card
            elevation={0}
            sx={{
                backgroundColor: "background.paper",
                backgroundImage: "none",
                display: "flex",
                flexDirection: "column",
                height: isFullscreen ? "100vh" : height,
                minHeight: isFullscreen ? "100vh" : 0,
                overflow: "hidden",
                ...fullscreenStyles,
                ...sx
            }}
            {...props}
        >
            <Box
                sx={{
                    px: 2,
                    py: 1.25,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1.5,
                    flexWrap: "wrap"
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                    <Box
                        sx={{
                            display: "inline-flex",
                            alignItems: "stretch",
                            backgroundColor: "background.paper",
                            p: 0.5,
                            height: 38,
                            boxSizing: "border-box",
                            borderRadius: 1.5,
                            gap: 0.5,
                            border: "1px solid",
                            borderColor: "divider"
                        }}
                    >
                        <Button
                            onClick={() => setTab("edit")}
                            size="small"
                            startIcon={<EditOutlined sx={{fontSize: 16}} />}
                            sx={(theme) => {
                                const isSelected = tab === "edit";
                                const activeColor = theme.palette.mode === "dark"
                                    ? theme.palette.primary.light
                                    : theme.palette.primary.main;
                                const activeBgColor = theme.palette.mode === "dark"
                                    ? alpha(theme.palette.primary.main, 0.16)
                                    : alpha(theme.palette.primary.main, 0.1);
                                const activeHoverBgColor = theme.palette.mode === "dark"
                                    ? alpha(theme.palette.primary.main, 0.22)
                                    : alpha(theme.palette.primary.main, 0.14);

                                return {
                                    height: "100%",
                                    minHeight: 0,
                                    py: 0,
                                    textTransform: "none",
                                    borderRadius: 1,
                                    fontWeight: isSelected ? 600 : 500,
                                    fontSize: "0.8125rem",
                                    px: 1.5,
                                    backgroundColor: isSelected ? activeBgColor : "transparent",
                                    backgroundImage: "none",
                                    color: isSelected ? activeColor : "text.secondary",
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                                    }
                                };
                            }}
                        >
                            Chỉnh sửa
                        </Button>
                        <Button
                            onClick={() => setTab("preview")}
                            size="small"
                            startIcon={<VisibilityOutlined sx={{fontSize: 16}} />}
                            sx={(theme) => {
                                const isSelected = tab === "preview";
                                const activeColor = theme.palette.mode === "dark"
                                    ? theme.palette.primary.light
                                    : theme.palette.primary.main;
                                const activeBgColor = theme.palette.mode === "dark"
                                    ? alpha(theme.palette.primary.main, 0.16)
                                    : alpha(theme.palette.primary.main, 0.1);
                                const activeHoverBgColor = theme.palette.mode === "dark"
                                    ? alpha(theme.palette.primary.main, 0.22)
                                    : alpha(theme.palette.primary.main, 0.14);

                                return {
                                    height: "100%",
                                    minHeight: 0,
                                    py: 0,
                                    textTransform: "none",
                                    borderRadius: 1,
                                    fontWeight: isSelected ? 600 : 500,
                                    fontSize: "0.8125rem",
                                    px: 1.5,
                                    backgroundColor: isSelected ? activeBgColor : "transparent",
                                    backgroundImage: "none",
                                    color: isSelected ? activeColor : "text.secondary",
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                                    }
                                };
                            }}
                        >
                            Xem trước
                        </Button>
                    </Box>

                    {tab === "edit" && (
                        <MarkdownTemplateMenu onSelectTemplate={handleInsertTemplate} />
                    )}
                </Box>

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

            {tab === "edit" && (
                <MarkdownEditorToolbar
                    fontSize={fontSize}
                    onFormat={handleFormat}
                    onUndo={() => editorRef.current?.trigger("toolbar", "undo")}
                    onRedo={() => editorRef.current?.trigger("toolbar", "redo")}
                    onZoomIn={handleZoomIn}
                    onZoomOut={handleZoomOut}
                    onResetZoom={handleResetZoom}
                />
            )}

            <Box
                sx={{
                    display: tab === "edit" ? "flex" : "none",
                    flexDirection: "column",
                    flex: 1,
                    minHeight: 280,
                    position: "relative",
                    height: isFullscreen ? "calc(100vh - 120px)" : "auto"
                }}
            >
                <MonacoCodeEditor
                    ref={editorRef}
                    height="100%"
                    fontSize={fontSize}
                    value={value}
                    onChange={onChange}
                    language="markdown"
                    sx={{position: "absolute", inset: 0, height: "100%"}}
                />
            </Box>

            {tab === "preview" && (
                <Box sx={{flex: 1, minHeight: 0, height: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
                    <MarkdownPreview
                        content={value}
                        sx={{
                            flex: 1,
                            minHeight: 0,
                            height: "100%",
                            maxHeight: "100%",
                            overflowY: "auto"
                        }}
                    />
                </Box>
            )}
        </Card>
    );
};
