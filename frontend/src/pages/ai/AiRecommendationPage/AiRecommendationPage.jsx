import {Box, Button, CircularProgress, Stack, Typography} from "@mui/material";
import {ModelTrainingOutlined} from "@mui/icons-material";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {AI_REC_MESSAGES} from "@constants/aiConstants.js";
import {useAiRecommendation} from "./useAiRecommendation.js";
import {RecActiveModelCard} from "./components/RecActiveModelCard.jsx";
import {RecLastTrainingCard} from "./components/RecLastTrainingCard.jsx";
import {RecModelVersionTable} from "./components/RecModelVersionTable.jsx";

const renderVersions = (models, {activatingVersion}, onActivate) => {
    if (models.length === 0) {
        return <CardEmptyState message="Chưa có phiên bản nào được train từ dữ liệu thật. Hệ thống đang dùng mô hình khởi tạo." />;
    }
    return <RecModelVersionTable models={models} activatingVersion={activatingVersion} onActivate={onActivate} />;
};

const renderContent = (data, status, actions) => {
    if (data.isLoading) return <Box sx={{py: 6, display: "flex", justifyContent: "center"}}><CircularProgress size={28} /></Box>;
    if (data.isError) return <CardEmptyState message={AI_REC_MESSAGES.LOAD_ERROR} />;
    return (
        <Stack spacing={2.5}>
            <RecActiveModelCard status={data.status} />
            <RecLastTrainingCard training={data.status.training} />
            <Box>
                <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 1.5}}>Các phiên bản đã train</Typography>
                {renderVersions(data.models, status, actions.onActivate)}
            </Box>
        </Stack>
    );
};

export const AiRecommendationPage = () => {
    useDocumentTitle("Mô hình gợi ý bài");

    const {data, status, actions} = useAiRecommendation();
    const isTrainDisabled = status.isTraining || status.isStartingTrain || data.isLoading;

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", md: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Mô hình gợi ý bài
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Mô hình học máy chọn bài tập phù hợp cho từng học viên. Hệ thống tự train lại mỗi đêm từ lịch sử nộp bài và chỉ thay mô hình khi bản mới không kém hơn.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={status.isTraining ? <CircularProgress size={16} color="inherit" /> : <ModelTrainingOutlined />}
                    onClick={actions.onTrain}
                    disabled={isTrainDisabled}
                    sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, boxShadow: "none", px: 2, py: 0.75, whiteSpace: "nowrap"}}
                >
                    {status.isTraining ? "Đang train" : "Train ngay"}
                </Button>
            </Box>

            {renderContent(data, status, actions)}
        </Box>
    );
};