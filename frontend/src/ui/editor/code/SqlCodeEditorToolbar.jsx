import {useState} from "react";
import {Box, Button, Divider, Menu, MenuItem, Tooltip, Typography} from "@mui/material";
import {ArrowDropDown, Fullscreen, FullscreenExit, Lock, PlayArrow, RestartAlt, Terminal} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {EditorZoomControls} from "@ui/editor/markdown/EditorZoomControls.jsx";

export const SqlCodeEditorToolbar = ({
    title = "Trình soạn mã",
    readOnly = false,
    dialectConfig = {},
    zoomConfig = {},
    actions = {},
    fullscreenConfig = {}
}) => {
    const {dialect = "", onDialectChange, supportedDialects = []} = dialectConfig;
    const {fontSize = 14, onZoomIn, onZoomOut, onResetZoom} = zoomConfig;
    const {onReset, onRun, onSubmit} = actions;
    const {isFullscreen = false, onToggleFullscreen} = fullscreenConfig;
    const [dialectAnchorEl, setDialectAnchorEl] = useState(null);
    const currentDialect = dialect || supportedDialects[0] || "";

    return (
        <Box
            sx={{
                px: 1.5,
                py: 0.75,
                borderBottom: "1px solid",
                borderColor: "divider",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 0.75
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 0.75, minWidth: 0}}>
                {readOnly ? (
                    <Lock sx={{fontSize: 18, color: "text.secondary"}} />
                ) : (
                    <Terminal sx={{fontSize: 18, color: "primary.main"}} />
                )}
                <Typography variant="subtitle2" noWrap sx={{fontWeight: 700, color: "text.primary"}}>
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

            <Box sx={{display: "flex", alignItems: "center", gap: 0.5, flexWrap: "wrap"}}>
                {onDialectChange && Array.isArray(supportedDialects) && supportedDialects.length > 0 && (
                    <Box sx={{display: "flex", alignItems: "center"}}>
                        <Tooltip title="Chọn phương ngữ SQL" arrow>
                            <Button
                                variant="outlined"
                                size="small"
                                endIcon={<ArrowDropDown sx={{fontSize: 16}} />}
                                onClick={(e) => setDialectAnchorEl(e.currentTarget)}
                                sx={{
                                    height: 28,
                                    minWidth: 0,
                                    px: 1,
                                    fontSize: "0.75rem",
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    borderColor: "divider",
                                    color: "text.primary",
                                    backgroundColor: "background.paper",
                                    textTransform: "none",
                                    "& .MuiButton-endIcon": {ml: 0.25, mr: -0.5}
                                }}
                            >
                                {currentDialect}
                            </Button>
                        </Tooltip>
                        <Menu
                            anchorEl={dialectAnchorEl}
                            open={Boolean(dialectAnchorEl)}
                            onClose={() => setDialectAnchorEl(null)}
                            sx={{zIndex: 2000}}
                            slotProps={{
                                paper: {
                                    sx: {
                                        mt: 0.5,
                                        minWidth: 96,
                                        borderRadius: 1.5,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        backgroundImage: "none",
                                        boxShadow: (theme) => theme.palette.mode === "dark"
                                            ? "0 4px 16px rgba(0, 0, 0, 0.4)"
                                            : "0 4px 16px rgba(0, 0, 0, 0.08)"
                                    }
                                }
                            }}
                        >
                            {supportedDialects.map((d) => (
                                <MenuItem
                                    key={d}
                                    selected={d === currentDialect}
                                    onClick={() => {
                                        setDialectAnchorEl(null);
                                        if (d !== currentDialect) {
                                            onDialectChange(d);
                                        }
                                    }}
                                    sx={{fontSize: "0.75rem", fontWeight: 700, minHeight: 30, py: 0.5}}
                                >
                                    {d}
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                )}

                <EditorZoomControls
                    fontSize={fontSize}
                    onZoomIn={onZoomIn}
                    onZoomOut={onZoomOut}
                    onResetZoom={onResetZoom}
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
                                    minWidth: 28,
                                    width: 28,
                                    height: 28,
                                    p: 0,
                                    borderRadius: 1,
                                    borderColor: "divider",
                                    color: "text.secondary",
                                    "&:hover": {color: "text.primary", borderColor: "text.secondary"}
                                }}
                            >
                                <RestartAlt sx={{fontSize: 17}} />
                            </TooltipButton>
                        )}

                        {onRun && (
                            <TooltipButton
                                title="Chạy truy vấn (Ctrl + Enter)"
                                variant="outlined"
                                color="primary"
                                size="small"
                                startIcon={<PlayArrow sx={{fontSize: 17}} />}
                                onClick={onRun}
                                sx={{
                                    textTransform: "none",
                                    fontWeight: 600,
                                    borderRadius: 1,
                                    px: 1.25,
                                    height: 28
                                }}
                            >
                                Chạy
                            </TooltipButton>
                        )}

                        {onSubmit && (
                            <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={onSubmit}
                                sx={{
                                    textTransform: "none",
                                    fontWeight: 600,
                                    borderRadius: 1,
                                    px: 1.5,
                                    height: 28,
                                    boxShadow: "none"
                                }}
                            >
                                Nộp bài
                            </Button>
                        )}
                    </>
                )}

                <TooltipButton
                    title={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
                    onClick={onToggleFullscreen}
                    variant="outlined"
                    size="small"
                    sx={{
                        minWidth: 28,
                        width: 28,
                        height: 28,
                        p: 0,
                        borderRadius: 1,
                        borderColor: "divider",
                        color: "text.secondary",
                        "&:hover": {color: "text.primary", borderColor: "text.secondary"}
                    }}
                >
                    {isFullscreen ? <FullscreenExit sx={{fontSize: 17}} /> : <Fullscreen sx={{fontSize: 17}} />}
                </TooltipButton>
            </Box>
        </Box>
    );
};
