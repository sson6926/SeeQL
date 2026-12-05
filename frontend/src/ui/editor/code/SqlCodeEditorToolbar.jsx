import {Box, Button, Divider, FormControl, MenuItem, Select, Typography} from "@mui/material";
import {Fullscreen, FullscreenExit, Lock, PlayArrow, RestartAlt, Terminal} from "@mui/icons-material";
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

    return (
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
                {onDialectChange && Array.isArray(supportedDialects) && supportedDialects.length > 0 && (
                    <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, fontSize: "0.6875rem"}}>
                            Phương ngữ
                        </Typography>
                        <FormControl size="small">
                            <Select
                                value={dialect || supportedDialects[0] || ""}
                                onChange={(e) => onDialectChange(e.target.value)}
                                displayEmpty
                                slotProps={{
                                    paper: {
                                        sx: {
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
                                sx={{
                                    height: 24,
                                    minWidth: 78,
                                    fontSize: "0.6875rem",
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    backgroundColor: "background.paper",
                                    "& .MuiSelect-select": {
                                        py: 0,
                                        pl: 0.75,
                                        pr: "20px !important",
                                        height: 24,
                                        display: "flex",
                                        alignItems: "center",
                                        fontSize: "0.6875rem"
                                    },
                                    "& .MuiSelect-icon": {
                                        fontSize: 14,
                                        right: 4
                                    }
                                }}
                            >
                                {supportedDialects.map((d) => (
                                    <MenuItem key={d} value={d} sx={{fontSize: "0.75rem", fontWeight: 700, minHeight: 28, py: 0.5}}>
                                        {d}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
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
                                title="Chạy truy vấn"
                                variant="outlined"
                                color="primary"
                                size="small"
                                startIcon={<PlayArrow sx={{fontSize: 18}} />}
                                onClick={onRun}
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

                        {onSubmit && (
                            <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={onSubmit}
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
                    title={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
                    onClick={onToggleFullscreen}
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
    );
};
