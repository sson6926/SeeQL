import {useEffect, useRef} from "react";
import {Box, Chip, CircularProgress, Typography} from "@mui/material";
import {AutoAwesomeOutlined} from "@mui/icons-material";
import {AI_MESSAGES, AI_QUICK_PROMPTS} from "@constants/aiConstants.js";
import {AiMessageBubble} from "./AiMessageBubble.jsx";

export const AiMessageList = ({chat, onPromptClick}) => {
    const {messages, isLoading, isError, isSending} = chat;
    const scrollRef = useRef(null);

    useEffect(() => {
        const node = scrollRef.current;
        if (node) node.scrollTop = node.scrollHeight;
    }, [messages]);

    if (isLoading) {
        return (
            <Box sx={{flex: 1, display: "flex", alignItems: "center", justifyContent: "center"}}>
                <CircularProgress size={24} />
            </Box>
        );
    }

    if (messages.length === 0) {
        return (
            <Box sx={{flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1.5, p: 3, textAlign: "center"}}>
                <AutoAwesomeOutlined sx={{fontSize: 32, color: "primary.main"}} />
                <Typography variant="body2" sx={{color: isError ? "error.main" : "text.secondary", maxWidth: 360}}>
                    {isError ? AI_MESSAGES.LOAD_ERROR : "Hỏi trợ lý về đề bài hoặc mã SQL của bạn. Trợ lý sẽ gợi ý hướng làm thay vì đưa ngay đáp án."}
                </Typography>
                <Box sx={{display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center"}}>
                    {AI_QUICK_PROMPTS.map((prompt) => (
                        <Chip
                            key={prompt}
                            label={prompt}
                            variant="outlined"
                            onClick={() => onPromptClick(prompt)}
                            disabled={isSending}
                            sx={{fontSize: "0.75rem"}}
                        />
                    ))}
                </Box>
            </Box>
        );
    }

    return (
        <Box ref={scrollRef} sx={{flex: 1, minHeight: 0, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2}}>
            {messages.map((message) => (
                <AiMessageBubble key={message.id} message={message} />
            ))}
        </Box>
    );
};