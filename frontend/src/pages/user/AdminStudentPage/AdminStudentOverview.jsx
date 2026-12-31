import {Link} from "react-router-dom";
import {Alert, Button, Grid, LinearProgress, Stack} from "@mui/material";
import {CheckCircleOutlineOutlined, LocalFireDepartmentOutlined, QueryStatsOutlined, SendOutlined} from "@mui/icons-material";
import {useQuery} from "@tanstack/react-query";
import {ActivityHeatmap} from "@pages/dashboard/DashboardPage/components/ActivityHeatmap.jsx";
import {getAdminStudentOverview} from "@services/userService.js";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {StackedBarChart} from "@ui/chart/StackedBarChart.jsx";
import {StudentDifficultyProgressCard} from "./StudentDifficultyProgressCard.jsx";
import {StudentSubmissionTable} from "./StudentSubmissionTable.jsx";

export const AdminStudentOverview = ({id, onSelect}) => {
    const overview = useQuery({
        queryKey: ["admin-student", id, "overview"],
        queryFn: () => getAdminStudentOverview(id)
    });

    if (overview.isPending) return <LinearProgress aria-label="Đang tải tổng quan" />;
    if (overview.isError) return <Alert severity="error">Không tải được tổng quan học viên.</Alert>;

    const {solvedCount, submissionCount, currentStreak, difficultyStats, dailySubmissions, recentSubmissions} = overview.data;
    const dailyBars = dailySubmissions.map(({day, total}, index) => {
        const date = `${day.slice(8)}/${day.slice(5, 7)}`;
        return {
            key: day,
            label: index === 0 || index === 14 || index === dailySubmissions.length - 1 ? date : "",
            total,
            tooltip: `${date} · ${total} lượt nộp`
        };
    });

    return (
        <Stack spacing={2.5}>
            <Stack direction={{xs: "column", sm: "row"}} spacing={1.5}>
                <StatTile icon={<CheckCircleOutlineOutlined color="success" />} label="Bài đã giải" value={solvedCount} />
                <StatTile icon={<SendOutlined color="primary" />} label="Lượt nộp" value={submissionCount} />
                <StatTile icon={<LocalFireDepartmentOutlined color="warning" />} label="Chuỗi ngày hoạt động" value={`${currentStreak} ngày`} />
            </Stack>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 7}}>
                    <DashboardCard icon={<QueryStatsOutlined color="primary" />} title="Lượt nộp trong 30 ngày gần đây">
                        {dailyBars.some(({total}) => total > 0)
                            ? <StackedBarChart items={dailyBars} height={160} restColor="primary" />
                            : <CardEmptyState message="Chưa có lượt nộp trong 30 ngày gần đây." />}
                    </DashboardCard>
                </Grid>
                <Grid size={{xs: 12, lg: 5}}>
                    <StudentDifficultyProgressCard difficultyStats={difficultyStats} />
                </Grid>
            </Grid>

            <ActivityHeatmap studentId={id} />

            <DashboardCard title="Bài nộp gần nhất" headerAction={
                <Button component={Link} to="?tab=submissions" size="small" sx={{textTransform: "none"}}>
                    Xem toàn bộ lịch sử
                </Button>
            }>
                <StudentSubmissionTable submissions={recentSubmissions} onSelect={onSelect} />
            </DashboardCard>
        </Stack>
    );
};
