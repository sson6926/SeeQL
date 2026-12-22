import {Box, Typography} from "@mui/material";
import {
    ContentCopyOutlined,
    ContentPasteGoOutlined,
    ContentPasteOutlined,
    FullscreenExitOutlined,
    KeyboardOutlined,
    MouseOutlined,
    PolicyOutlined,
    VisibilityOffOutlined
} from "@mui/icons-material";
import {CONTEST_EVENT_LOG_TYPE_LABELS, CONTEST_EVENT_TYPES} from "@constants/contestConstants.js";

const TYPE_STYLES = {
    [CONTEST_EVENT_TYPES.TAB_HIDDEN]: {Icon: VisibilityOffOutlined, color: "warning"},
    [CONTEST_EVENT_TYPES.FULLSCREEN_EXIT]: {Icon: FullscreenExitOutlined, color: "warning"},
    [CONTEST_EVENT_TYPES.BLOCKED_SHORTCUT]: {Icon: KeyboardOutlined, color: "error"},
    [CONTEST_EVENT_TYPES.CONTEXT_MENU]: {Icon: MouseOutlined, color: "info"},
    [CONTEST_EVENT_TYPES.COPY]: {Icon: ContentCopyOutlined, color: "info"},
    [CONTEST_EVENT_TYPES.PASTE_INTERNAL]: {Icon: ContentPasteOutlined, color: "info"},
    [CONTEST_EVENT_TYPES.PASTE_EXTERNAL]: {Icon: ContentPasteGoOutlined, color: "error"}
};

const DEFAULT_STYLE = {Icon: PolicyOutlined, color: "warning"};

export const ParticipantLogTypeBadge = ({type}) => {
    const {Icon, color} = TYPE_STYLES[type] || DEFAULT_STYLE;

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
            <Icon sx={{fontSize: 18, color: `${color}.main`, flexShrink: 0}} />
            <Typography variant="body2" sx={{fontWeight: 600}}>
                {CONTEST_EVENT_LOG_TYPE_LABELS[type] || type}
            </Typography>
        </Box>
    );
};