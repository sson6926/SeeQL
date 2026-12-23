import {Box, Typography} from "@mui/material";
import {HistoryOutlined} from "@mui/icons-material";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {formatClassificationMetric, formatCount, formatMetric, formatRate, getTrainingResultBadge} from "@utils/ai/recHelpers.js";
import {AI_REC_CLASSIFICATION_METRICS, AI_REC_TRIGGER_LABELS} from "@constants/aiConstants.js";
import {RecRankingTable} from "./RecRankingTable.jsx";

const renderTestMetrics = (metrics) => (
    <Box>
        <Typography variant="subtitle2" sx={{fontWeight: 700}}>Kết quả trên tập kiểm tra</Typography>
        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1}}>
            {formatCount(metrics.test.samples)} mẫu thật mới nhất mà mô hình chưa thấy khi train, {formatRate(metrics.test.positive_rate)} nhãn nên gợi ý, ngưỡng phân loại 0.5. AUC trên tập train là {formatMetric(metrics.train?.auc)}.
        </Typography>
        <Box sx={{display: "grid", gridTemplateColumns: {xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(6, 1fr)"}, gap: 1.5}}>
            {AI_REC_CLASSIFICATION_METRICS.map(({key, label, format}) => (
                <StatTile key={key} label={label} value={formatClassificationMetric(metrics.test[key], format)} />
            ))}
        </Box>
    </Box>
);

const renderResult = (result) => {
    const badge = getTrainingResultBadge(result);
    const message = result.reason || result.note;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
            <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                <TagBadge color={badge.color} size="small">{badge.label}</TagBadge>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {AI_REC_TRIGGER_LABELS[result.trigger]}, xong lúc {formatDateTime(result.finished_at)}
                </Typography>
            </Box>
            {message && <Typography variant="body2">{message}</Typography>}
            <Box sx={{display: "grid", gridTemplateColumns: {xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)"}, gap: 1.5}}>
                <StatTile label="Lượt nộp đã đọc" value={formatCount(result.submissions)} />
                <StatTile label="Mẫu thật" value={formatCount(result.real_samples)} />
                <StatTile label="Mẫu giả lập" value={formatCount(result.synthetic_samples)} />
                <StatTile label="Tỷ lệ nhãn nên gợi ý" value={formatRate(result.real_positive_rate)} />
            </Box>
            {result.metrics?.test && renderTestMetrics(result.metrics)}
            {result.metrics?.ranking && <RecRankingTable ranking={result.metrics.ranking} />}
        </Box>
    );
};

export const RecLastTrainingCard = ({training}) => (
    <DashboardCard icon={<HistoryOutlined color="primary" />} title="Lần train gần nhất">
        {training.last
            ? renderResult(training.last)
            : <CardEmptyState message="Chưa có lần train nào kể từ khi dịch vụ khởi động." />}
    </DashboardCard>
);