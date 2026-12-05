import {Box, Typography, useTheme} from "@mui/material";
import {FlakyOutlined} from "@mui/icons-material";
import {TEACHER_PATHS} from "@constants/routePaths.js";
import {DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {DonutChart} from "@ui/chart/DonutChart.jsx";

export const TeacherSubmissionErrorsCard = ({submissionErrors}) => {
    const theme = useTheme();
    const errors = [...(submissionErrors || [])].filter((item) => item.count > 0).sort((a, b) => b.count - a.count);
    const totalErrors = errors.reduce((sum, item) => sum + item.count, 0);
    const topError = errors[0];

    const segments = errors.map((item) => ({
        key: item.key,
        value: item.count,
        color: theme.palette.errorTypes[item.key],
        tooltip: `${item.label}: ${item.count} lượt (${item.percentage}%)`
    }));

    return (
        <DashboardCard
            icon={<FlakyOutlined sx={{color: "error.main", fontSize: 22}} />}
            title="Phân loại lỗi nộp bài của học viên"
            viewAllPath={TEACHER_PATHS.SUBMISSIONS}
        >
            {submissionErrors === null && <CardEmptyState isError />}
            {submissionErrors && totalErrors === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_ERRORS} />}
            {totalErrors > 0 && (
                <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "row"}, alignItems: "center", gap: {xs: 2.5, sm: 4}, flex: 1}}>
                    <DonutChart segments={segments} centerValue={totalErrors} centerLabel="lượt lỗi" />
                    <Box sx={{flex: 1, width: "100%", display: "flex", flexDirection: "column", gap: 0.5}}>
                        {errors.map((item) => (
                            <Box
                                key={item.key}
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "10px minmax(0, 1fr) auto 48px",
                                    alignItems: "center",
                                    columnGap: 1.25,
                                    py: 0.75,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    "&:last-of-type": {borderBottom: "none"}
                                }}
                            >
                                <Box sx={{width: 10, height: 10, borderRadius: 0.5, backgroundColor: theme.palette.errorTypes[item.key]}} />
                                <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                                    {item.label}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                    {item.count} lượt
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, textAlign: "right"}}>
                                    {item.percentage}%
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>
            )}
        </DashboardCard>
    );
};