import {useMemo} from "react";
import {Avatar, Box, Typography} from "@mui/material";
import {ContestIcpcProblemCell} from "./ContestIcpcProblemCell.jsx";

const RANK_WIDTH = 72;
const NAME_WIDTH = 220;
const RESULT_WIDTH = 104;
const PROBLEM_WIDTH = 72;

const stickyCell = (left, width, isHead) => ({
    position: {sm: "sticky"},
    left: {sm: left},
    zIndex: isHead ? 3 : 1,
    minWidth: width,
    maxWidth: width,
    background: (theme) => isHead
        ? `linear-gradient(${theme.palette.action.hover}, ${theme.palette.action.hover}), ${theme.palette.background.paper}`
        : theme.palette.background.paper
});

const sticky = (left, width) => ({headSx: stickyCell(left, width, true), cellSx: stickyCell(left, width, false)});

const buildRankColumn = (highlightTop) => ({
    id: "rank",
    label: "Hạng",
    align: "center",
    sortable: false,
    minWidth: RANK_WIDTH,
    render: (u) => (
        <Typography variant="body2" sx={{fontWeight: 800, color: u.rank <= 3 && highlightTop ? "primary.main" : "text.secondary"}}>
            #{u.rank}
        </Typography>
    )
});

const nameColumn = {
    id: "name",
    label: "Thí sinh",
    sortable: false,
    render: (u) => (
        <Box sx={{display: "flex", alignItems: "center", gap: 1.5, minWidth: 0}}>
            <Avatar
                src={u.avatarUrl || undefined}
                alt={u.name || "Thí sinh"}
                sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}
            >
                {u.name ? u.name.charAt(0).toUpperCase() : "U"}
            </Avatar>
            <Typography variant="body2" noWrap sx={{fontWeight: 700}}>
                {u.name || "Thí sinh ẩn danh"}
            </Typography>
        </Box>
    )
};

const ioiColumns = [
    {
        id: "score",
        label: "Tổng điểm",
        align: "center",
        sortable: false,
        minWidth: 120,
        render: (u) => (
            <Typography variant="body2" sx={{fontWeight: 800, color: "primary.main"}}>
                {u.score}
            </Typography>
        )
    },
    {
        id: "solvedCount",
        label: "Số bài đã giải",
        align: "center",
        sortable: false,
        minWidth: 120,
        render: (u) => (
            <Typography variant="body2" sx={{fontWeight: 700, color: "success.main"}}>
                {u.solvedCount} bài
            </Typography>
        )
    }
];

const icpcResultColumn = {
    id: "result",
    label: "Kết quả",
    align: "center",
    sortable: false,
    whiteSpace: "nowrap",
    ...sticky(RANK_WIDTH + NAME_WIDTH, RESULT_WIDTH),
    render: (u) => (
        <Box>
            <Typography variant="body2" sx={{fontWeight: 800, color: "success.main", lineHeight: 1.2}}>
                {u.solvedCount} bài
            </Typography>
            <Typography variant="caption" sx={{color: "text.secondary"}}>
                {u.penaltyMinutes} phút
            </Typography>
        </Box>
    )
};

const buildProblemColumns = (labels) => labels.map((label, index) => ({
    id: `problem${label}`,
    label,
    align: "center",
    sortable: false,
    minWidth: PROBLEM_WIDTH,
    cellSx: {px: 0.5},
    render: (u) => <ContestIcpcProblemCell cell={u.problems[index]} />
}));

export const useContestLeaderboardColumns = ({isIcpc, problemLabels, highlightTop}) => {
    return useMemo(() => {
        const rankColumn = buildRankColumn(highlightTop);
        if (!isIcpc) {
            return {columns: [rankColumn, nameColumn, ...ioiColumns], tableMinWidth: 550};
        }
        const labels = problemLabels ?? [];
        return {
            columns: [
                {...rankColumn, ...sticky(0, RANK_WIDTH)},
                {...nameColumn, ...sticky(RANK_WIDTH, NAME_WIDTH)},
                icpcResultColumn,
                ...buildProblemColumns(labels)
            ],
            tableMinWidth: RANK_WIDTH + NAME_WIDTH + RESULT_WIDTH + labels.length * PROBLEM_WIDTH
        };
    }, [isIcpc, problemLabels, highlightTop]);
};
