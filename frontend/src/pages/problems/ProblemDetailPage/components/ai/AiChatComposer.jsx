import {useState} from "react";
import {Box, FormControlLabel, IconButton, Switch, TextField, Tooltip, Typography} from "@mui/material";
import {SendOutlined, StopCircleOutlined} from "@mui/icons-material";
import {AI_LIMITS} from "@constants/aiConstants.js";
import {AiModelSelect} from "./AiModelSelect.jsx";

export const AiChatComposer = ({composer, isSending, isStreaming, onSend, onStop}) => {
    const {includeSql, onIncludeSqlChange, modelPicker} = composer;
    const [text, setText] = useState("");
    const trimmedText = text.trim();

    const handleSend = () => {
        if (!trimmedText || isSending) return;
        onSend(trimmedText);
        setText("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Box sx={{p: 1.5, borderTop: "1px solid", borderColor: "divider", display: "flex", flexDirection: "column", gap: 1.25}}>
            <Box sx={{display: "flex", alignItems: "flex-end", gap: 1}}>
                <TextField
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Hỏi trợ lý về bài tập này"
                    multiline
                    maxRows={6}
                    size="small"
                    fullWidth
                    slotProps={{htmlInput: {maxLength: AI_LIMITS.MESSAGE_MAX_LENGTH, "aria-label": "Nội dung câu hỏi"}}}
                    sx={{
                        "& .MuiOutlinedInput-root": {height: "auto", minHeight: 40, py: 1, px: 1.5, borderRadius: 1.5, fontSize: "0.8125rem"},
                        "& .MuiInputBase-inputMultiline": {p: 0}
                    }}
                />
                {isStreaming ? (
                    <Tooltip title="Dừng trả lời">
                        <IconButton color="error" aria-label="Dừng trả lời" onClick={onStop}>
                            <StopCircleOutlined />
                        </IconButton>
                    </Tooltip>
                ) : (
                    <Tooltip title="Gửi">
                        <span>
                            <IconButton color="primary" aria-label="Gửi câu hỏi" onClick={handleSend} disabled={!trimmedText || isSending}>
                                <SendOutlined />
                            </IconButton>
                        </span>
                    </Tooltip>
                )}
            </Box>
            <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap"}}>
                <FormControlLabel
                    control={<Switch size="small" checked={includeSql} onChange={(e) => onIncludeSqlChange(e.target.checked)} />}
                    label={<Typography variant="caption" sx={{color: "text.secondary"}}>Gửi kèm mã SQL đang viết</Typography>}
                    sx={{ml: 0}}
                />
                <AiModelSelect modelPicker={modelPicker} disabled={isSending} />
            </Box>
        </Box>
    );
};