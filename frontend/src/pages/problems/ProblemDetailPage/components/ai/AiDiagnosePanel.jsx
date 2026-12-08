import {Box, Button, CircularProgress, Typography} from "@mui/material";
import {AutoAwesomeOutlined} from "@mui/icons-material";
import {AI_DIAGNOSE_SEVERITY_COLORS} from "@constants/aiConstants.js";

export const AiDiagnosePanel = ({diagnose, executionError}) => {
    const {result, isLoading, onExplain} = diagnose;

    if (isLoading) {
        return (
            <Box sx={{display: "flex", alignItems: "center", gap: 1, color: "text.secondary"}}>
                <CircularProgress size={16} />
                <Typography variant="body2">Trợ lý đang phân tích mã SQL...</Typography>
            </Box>
        );
    }

    if (!result) {
        return (
            <Button
                variant="outlined"
                size="small"
                startIcon={<AutoAwesomeOutlined />}
                onClick={() => onExplain(executionError)}
                sx={{alignSelf: "flex-start", textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
            >
                Giải thích lỗi
            </Button>
        );
    }

    return (
        <Box sx={{p: 2, borderRadius: 1, border: "1px solid", borderColor: "primary.main", display: "flex", flexDirection: "column", gap: 1}}>
            <Typography variant="subtitle2" sx={{display: "flex", alignItems: "center", gap: 1, fontWeight: 700, color: "primary.main"}}>
                <AutoAwesomeOutlined sx={{fontSize: 18}} />
                Trợ lý giải thích
            </Typography>
            <Typography variant="body2" sx={{wordBreak: "break-word"}}>{result.summary}</Typography>
            {result.markers.map((marker) => (
                <Typography
                    key={`${marker.line}-${marker.start_col}-${marker.message}`}
                    variant="body2"
                    sx={{color: AI_DIAGNOSE_SEVERITY_COLORS[marker.severity], wordBreak: "break-word"}}
                >
                    Dòng {marker.line}, cột {marker.start_col}: {marker.message}
                </Typography>
            ))}
            {result.hint && (
                <Typography variant="body2" sx={{color: "text.secondary", wordBreak: "break-word"}}>
                    Gợi ý: {result.hint}
                </Typography>
            )}
        </Box>
    );
};