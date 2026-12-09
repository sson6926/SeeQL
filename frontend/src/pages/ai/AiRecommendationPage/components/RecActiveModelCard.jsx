import {Box} from "@mui/material";
import {AutoGraphOutlined} from "@mui/icons-material";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {formatMetric, getTestMetrics, getVersionLabel} from "@utils/ai/recHelpers.js";

export const RecActiveModelCard = ({status}) => {
    const {activeVersion, trainedAt, metrics, training} = status;

    return (
        <DashboardCard icon={<AutoGraphOutlined color="primary" />} title="Mô hình đang dùng">
            <Box sx={{display: "grid", gridTemplateColumns: {xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)"}, gap: 1.5}}>
                <StatTile label="Phiên bản" value={getVersionLabel(activeVersion)} />
                <StatTile label="Train lúc" value={formatDateTime(trainedAt)} />
                <StatTile label="AUC trên tập kiểm tra" value={formatMetric(getTestMetrics(metrics)?.auc)} />
                <StatTile label="Lần train tự động tiếp theo" value={formatDateTime(training.next_run)} />
            </Box>
        </DashboardCard>
    );
};