import {Box, Button, Chip, CircularProgress, Typography} from "@mui/material";
import {ArrowBack, SaveOutlined} from "@mui/icons-material";

export const ContestBuilderHeader = ({
    contest,
    problemCount = 0,
    totalPoints = 0,
    hasChanges = false,
    isSaving = false,
    onBack = () => {},
    onSave = () => {}
}) => {
    return (
        <Box sx={{mb: 2, flexShrink: 0}}>
            <Button
                variant="text"
                color="inherit"
                startIcon={<ArrowBack sx={{fontSize: 18}} />}
                onClick={onBack}
                sx={{
                    mb: 1,
                    px: 0.5,
                    py: 0.25,
                    minHeight: "auto",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    color: "text.secondary",
                    "&:hover": {color: "text.primary", bgcolor: "transparent"}
                }}
            >
                Quay lại kỳ thi
            </Button>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", md: "center"},
                    flexDirection: {xs: "column", md: "row"},
                    gap: 2
                }}
            >
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap", mb: 0.5}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.2rem", sm: "1.35rem", md: "1.4rem"}, wordBreak: "break-word"}}>
                            {contest?.title || "Cấu hình đề thi"}
                        </Typography>
                        {contest?.type && (
                            <Chip
                                label={contest.type === "PUBLIC" ? "Kỳ thi công khai" : "Kỳ thi kín"}
                                size="small"
                                color={contest.type === "PUBLIC" ? "info" : "warning"}
                                variant="outlined"
                                sx={{fontWeight: 600, fontSize: "0.75rem", height: 22, borderRadius: 1}}
                            />
                        )}
                    </Box>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                        Xây dựng đề thi từ ngân hàng bài tập, cấu hình mã nhãn thứ tự và thang điểm.
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        alignItems: {xs: "stretch", sm: "center"},
                        gap: 1.5,
                        width: {xs: "100%", md: "auto"},
                        flexShrink: 0
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: {xs: "center", sm: "flex-start"},
                            gap: 1.5,
                            px: 1.75,
                            py: 0.75,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper"
                        }}
                    >
                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 500, fontSize: "0.825rem"}}>
                            Đề thi: <Typography component="span" sx={{fontWeight: 700, color: "text.primary"}}>{problemCount} bài</Typography>
                        </Typography>
                        <Typography variant="body2" sx={{color: "divider"}}>|</Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 500, fontSize: "0.825rem"}}>
                            Tổng điểm: <Typography component="span" sx={{fontWeight: 700, color: "primary.main"}}>{totalPoints}đ</Typography>
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={onSave}
                        disabled={isSaving || problemCount === 0 || !hasChanges}
                        startIcon={isSaving ? <CircularProgress size={16} color="inherit" /> : <SaveOutlined />}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            px: 2.25,
                            height: 38,
                            boxShadow: "none",
                            whiteSpace: "nowrap",
                            width: {xs: "100%", sm: "auto"}
                        }}
                    >
                        {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};
