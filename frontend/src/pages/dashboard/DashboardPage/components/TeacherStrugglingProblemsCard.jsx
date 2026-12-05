import {useNavigate} from "react-router-dom";
import {Box, LinearProgress, Typography} from "@mui/material";
import {ReportProblemOutlined} from "@mui/icons-material";
import {TEACHER_PATHS} from "@constants/routePaths.js";
import {DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {getDifficultyTagProps, getProblemDetailUrl} from "@utils/problem/problemHelpers.js";

const STRUGGLING_COLUMNS = [
    {
        id: "title",
        label: "Bài tập",
        sortable: false,
        minWidth: 220,
        render: (problem) => (
            <>
                <Typography variant="body2" sx={{fontWeight: 700}}>{problem.title}</Typography>
                <Typography variant="caption" sx={{color: "text.secondary"}}>Chủ đề: {problem.topic}</Typography>
            </>
        )
    },
    {
        id: "difficulty",
        label: "Độ khó",
        sortable: false,
        render: (problem) => {
            const difficulty = getDifficultyTagProps(problem.difficulty);
            return <TagBadge color={difficulty.color} size="small">{difficulty.label}</TagBadge>;
        }
    },
    {
        id: "passRate",
        label: "Tỷ lệ đạt",
        sortable: false,
        minWidth: 140,
        align: "center",
        render: (problem) => (
            <Typography variant="caption" sx={{fontWeight: 700, color: "error.main", minWidth: 32}}>
                {problem.passRate}%
            </Typography>
        )
    },
    {
        id: "failedCount",
        label: "Lượt sai",
        sortable: false,
        align: "center",
        render: (problem) => `${problem.failedCount}/${problem.totalSubmissions}`
    },
    {
        id: "commonError",
        label: "Lỗi phổ biến",
        sortable: false,
        render: (problem) => (
            <Typography variant="body2" sx={{color: "error.main", fontWeight: 600}}>
                {problem.commonError}
            </Typography>
        )
    }
];

export const TeacherStrugglingProblemsCard = ({strugglingProblems}) => {
    const navigate = useNavigate();

    return (
        <DashboardCard
            icon={<ReportProblemOutlined sx={{color: "error.main", fontSize: 22}} />}
            title="Bài tập học viên hay sai nhiều"
            viewAllPath={TEACHER_PATHS.PROBLEMS}
        >
            {strugglingProblems === null && <CardEmptyState isError />}
            {strugglingProblems?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_STRUGGLING} />}
            {strugglingProblems?.length > 0 && (
                <ResponsiveTable
                    columns={STRUGGLING_COLUMNS}
                    data={strugglingProblems}
                    tableMinWidth={640}
                    onRowClick={(problem) => navigate(getProblemDetailUrl(problem, TEACHER_PATHS.PROBLEMS))}
                />
            )}
        </DashboardCard>
    );
};