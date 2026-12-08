import {useMemo} from "react";
import {Link} from "react-router-dom";
import {Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getDifficultyTagProps, getProblemDetailUrl, getStatusTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const useProblemTableColumns = (
    pathname,
    {
        currentUserId = null,
        canViewInternalDetails = false,
        hideStatusColumn = false,
        hideTopicColumn = false,
        hideAuthorColumn = false,
        hideUpdatedAtColumn = false
    } = {}
) => {
    return useMemo(() => {
        const base = [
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
            ...(!hideTopicColumn ? [{
                id: "topic",
                label: "Chủ đề",
                minWidth: 140,
                whiteSpace: "nowrap",
                cellSx: {color: "text.secondary", maxWidth: 180},
                render: (problem) => {
                    const rawTopics = Array.isArray(problem.topics) && problem.topics.length > 0
                        ? problem.topics.map((t) => t.name).filter(Boolean).join(", ")
                        : (problem.topic ? getTopicLabel(problem.topic) : "");
                    const topicText = rawTopics ? rawTopics.toUpperCase() : "";
                    if (!topicText) return "";
                    return (
                        <Typography
                            variant="body2"
                            title={topicText}
                            sx={{
                                color: "inherit",
                                fontSize: "0.8125rem",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            }}
                        >
                            {topicText}
                        </Typography>
                    );
                }
            }] : []),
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
            }
        ];

        if (canViewInternalDetails) {
            if (!hideStatusColumn) {
                base.push({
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
                });
            }

            base.push(
                {
                    id: "visibility",
                    label: "Hiển thị",
                    minWidth: 120,
                    whiteSpace: "nowrap",
                    render: (problem) => {
                        const isPublic = (problem.visibility || "PUBLIC") === "PUBLIC";
                        return (
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {isPublic ? "Công khai" : "Nội bộ"}
                            </Typography>
                        );
                    }
                },
                ...(!hideAuthorColumn ? [{
                    id: "author",
                    label: "Người tạo",
                    sortable: false,
                    minWidth: 140,
                    whiteSpace: "nowrap",
                    cellSx: {color: "text.secondary"},
                    render: (problem) => {
                        const authorName = problem.author?.name || "Hệ thống";
                        const isMine = currentUserId != null && problem.author?.id != null && String(problem.author.id) === String(currentUserId);
                        return isMine ? `${authorName} (Bạn)` : authorName;
                    }
                }] : []),
                ...(!hideUpdatedAtColumn ? [{
                    id: "updatedAt",
                    label: "Cập nhật",
                    minWidth: 150,
                    whiteSpace: "nowrap",
                    cellSx: {color: "text.secondary"},
                    render: (problem) => formatDateTime(problem.updatedAt || problem.createdAt)
                }] : [])
            );
        }

        return base;
    }, [canViewInternalDetails, currentUserId, hideAuthorColumn, hideStatusColumn, hideTopicColumn, hideUpdatedAtColumn, pathname]);
};