import {Typography} from "@mui/material";
import {AccessTimeOutlined} from "@mui/icons-material";
import {DASHBOARD_MESSAGES, PEAK_HOUR_CHART_HEIGHT, PEAK_HOUR_LABEL_STEP} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {StackedBarChart} from "@ui/chart/StackedBarChart.jsx";
import {buildPeakHourItems, findPeakHour} from "@utils/dashboard/dashboardHelpers.js";

export const AdminPeakHoursCard = ({peakHours}) => {
    const peakHour = peakHours?.length > 0 ? findPeakHour(peakHours) : null;
    const hasSubmissions = peakHour?.submissions > 0;

    return (
        <DashboardCard
            icon={<AccessTimeOutlined sx={{color: "warning.main", fontSize: 22}} />}
            title="Khung giờ cao điểm"
        >
            {!peakHours && <CardEmptyState isError />}
            {peakHours && !hasSubmissions && <CardEmptyState message={DASHBOARD_MESSAGES.NO_SUBMISSIONS} />}
            {hasSubmissions && (
                <>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 1.5}}>
                        Trong 7 ngày gần nhất, đông nhất lúc{" "}
                        <Typography component="span" variant="body2" sx={{fontWeight: 700, color: "warning.main"}}>
                            {peakHour.hour}
                        </Typography>
                        {" "}với {peakHour.submissions} lượt nộp
                    </Typography>
                    <StackedBarChart
                        items={buildPeakHourItems(peakHours, PEAK_HOUR_LABEL_STEP)}
                        height={PEAK_HOUR_CHART_HEIGHT}
                        restColor="primary"
                    />
                </>
            )}
        </DashboardCard>
    );
};