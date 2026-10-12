import {useMemo} from "react";
import {Link} from "react-router-dom";
import {Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemDetailUrl, getStatusTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const useProblemTableColumns = (pathname) => {
    return useMemo(() => [
        {
            id: "title",
            label: "Tiêu đề bài tập",
            minWidth: 200,
            cellSx: {fontWeight: 600, color: "text.primary"},
            render: (problem) => (
                <Typography
                    component={Link}
                    to={getProblemDetailUrl(problem.slug || problem.id, pathname)}
                    sx={{
                        color: "text.primary",
                        textDecoration: "none",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        "&:hover": {
                            color: "primary.main",
                            textDecoration: "underline"
                        }
                    }}
                >
                    {problem.title}
                </Typography>
            )
        },
        {
            id: "topic",
            label: "Chủ đề",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (problem) => problem.topics?.map((t) => t.name).join(", ") || getTopicLabel(problem.topic)
        },
        {
            id: "difficulty",
            label: "Độ khó",
            minWidth: 100,
            whiteSpace: "nowrap",
            render: (problem) => {
                const diffProps = getDifficultyTagProps(problem.difficulty);
                return (
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "status",
            label: "Trạng thái",
            minWidth: 120,
            whiteSpace: "nowrap",
            render: (problem) => {
                const statusProps = getStatusTagProps(problem.status);
                return (
                    <TagBadge color={statusProps.color} size="small">
                        {statusProps.textLabel}
                    </TagBadge>
                );
            }
        },
        {
            id: "updatedAt",
            label: "Cập nhật",
            minWidth: 120,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (problem) => {
                const rawDate = problem.updatedAt || problem.createdAt;
                if (!rawDate) return "-";
                const date = new Date(rawDate);
                return isNaN(date.getTime()) ? rawDate : date.toLocaleDateString("vi-VN");
            }
        }
    ], [pathname]);
};
