import {Box, Chip, CircularProgress, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {CodeOutlined, ConstructionOutlined} from "@mui/icons-material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {AI_TOOL_LABELS, AI_TURN_STATUS, AI_TURN_STATUS_MESSAGES} from "@constants/aiConstants.js";

const markdownSx = {p: 0, minHeight: 0, maxHeight: "none", overflowY: "visible", fontSize: "0.8125rem", lineHeight: 1.7};

export const AiMessageBubble = ({message}) => {
    const {role, content, sql, status, toolNames, errorMessage} = message;

    if (role === "user") {
        return (
            <Box
                sx={(theme) => ({
                    alignSelf: "flex-end",
                    maxWidth: "85%",
                    px: 1.75,
                    py: 1,
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.primary.main, 0.12),
                    wordBreak: "break-word"
                })}
            >
                <Typography variant="body2" sx={{whiteSpace: "pre-wrap"}}>{content}</Typography>
                {sql && (
                    <Typography variant="caption" sx={{display: "flex", alignItems: "center", gap: 0.5, mt: 0.5, color: "text.secondary"}}>
                        <CodeOutlined sx={{fontSize: 14}} />
                        Đã gửi kèm mã SQL
                    </Typography>
                )}
            </Box>
        );
    }

    const isRunning = status === AI_TURN_STATUS.RUNNING;
    const statusMessage = errorMessage || AI_TURN_STATUS_MESSAGES[status];

    return (
        <Box sx={{alignSelf: "flex-start", maxWidth: "100%", minWidth: 0, display: "flex", flexDirection: "column", gap: 0.75}}>
            {toolNames.length > 0 && (
                <Box sx={{display: "flex", gap: 0.5, flexWrap: "wrap"}}>
                    {toolNames.map((name, index) => (
                        <Chip
                            key={`${name}-${index}`}
                            size="small"
                            variant="outlined"
                            icon={<ConstructionOutlined sx={{fontSize: 14}} />}
                            label={AI_TOOL_LABELS[name] || name}
                            sx={{fontSize: "0.6875rem"}}
                        />
                    ))}
                </Box>
            )}
            {content && <MarkdownPreview content={content} sx={markdownSx} />}
            {isRunning && !content && (
                <Box sx={{display: "flex", alignItems: "center", gap: 1, color: "text.secondary"}}>
                    <CircularProgress size={14} />
                    <Typography variant="caption">Trợ lý đang suy nghĩ...</Typography>
                </Box>
            )}
            {!isRunning && statusMessage && (
                <Typography variant="caption" sx={{color: status === AI_TURN_STATUS.ERROR ? "error.main" : "text.secondary"}}>
                    {statusMessage}
                </Typography>
            )}
        </Box>
    );
};