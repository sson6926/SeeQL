import {Box} from "@mui/material";
import {ZoomIn, ZoomOut} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

export const EditorZoomControls = ({
    fontSize = 14,
    onZoomIn,
    onZoomOut,
    onResetZoom,
    min = 10,
    max = 28,
    sx = {},
    ...props
}) => {
    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 0.5, ...sx}} {...props}>
            <TooltipButton
                title="Thu nhỏ cỡ chữ"
                onClick={onZoomOut}
                disabled={fontSize <= min}
                sx={{minWidth: 28, width: 28, height: 28, p: 0, color: "text.secondary"}}
            >
                <ZoomOut sx={{fontSize: 18}} />
            </TooltipButton>

            <TooltipButton
                title="Bấm để đặt lại cỡ chữ mặc định (14px)"
                onClick={onResetZoom}
                sx={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    minWidth: 32,
                    height: 24,
                    p: 0,
                    color: "text.primary",
                    borderRadius: 1,
                    "&:hover": {backgroundColor: "action.hover"}
                }}
            >
                {fontSize}px
            </TooltipButton>

            <TooltipButton
                title="Phóng to cỡ chữ"
                onClick={onZoomIn}
                disabled={fontSize >= max}
                sx={{minWidth: 28, width: 28, height: 28, p: 0, color: "text.secondary"}}
            >
                <ZoomIn sx={{fontSize: 18}} />
            </TooltipButton>
        </Box>
    );
};
