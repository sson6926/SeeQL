import {Link} from "react-router-dom";
import {Box, Card, IconButton, Typography} from "@mui/material";
import {MoreVert} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemDetailUrl, getStatusTagProps} from "@utils/problem/problemHelpers.js";

export const TopicProblemCardItem = ({problem, rolePrefix, isAdmin, isStudent = false, onAction}) => {
    const diff = getDifficultyTagProps(problem.difficulty);

    return (
        <Card
            elevation={0}
            sx={{
                p: 2,
                height: "100%",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
            }}
        >
            <Box sx={{pr: isAdmin && onAction ? 4 : 0}}>
                <Typography
                    component={Link}
                    to={getProblemDetailUrl(problem.slug || problem.id, rolePrefix)}
                    sx={{
                        color: "text.primary",
                        textDecoration: "none",
                        fontWeight: 600,
                        fontSize: "0.9375rem",
                        lineHeight: 1.4,
                        display: "block",
                        mb: 0.5,
                        "&:hover": {
                            color: "primary.main",
                            textDecoration: "underline"
                        }
                    }}
                >
                    {problem.title || "Chưa đặt tiêu đề"}
                </Typography>

                {problem.slug && (
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1.5}}>
                        {problem.slug}
                    </Typography>
                )}

                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                    <TagBadge color={diff.color} size="small">
                        {diff.label}
                    </TagBadge>
                    {!isStudent && problem.status && (
                        <TagBadge color={getStatusTagProps(problem.status).color} size="small">
                            {getStatusTagProps(problem.status).textLabel}
                        </TagBadge>
                    )}
                    {!isStudent && (
                        <TagBadge color={(problem.visibility || "PUBLIC") === "PUBLIC" ? "success" : "warning"} size="small">
                            {(problem.visibility || "PUBLIC") === "PUBLIC" ? "Công khai" : "Chỉ cho kỳ thi"}
                        </TagBadge>
                    )}
                </Box>
            </Box>

            {isAdmin && onAction && (
                <IconButton
                    size="small"
                    onClick={(e) => onAction(e, problem)}
                    aria-label="Thao tác bài tập"
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        color: "text.secondary"
                    }}
                >
                    <MoreVert fontSize="small" />
                </IconButton>
            )}
        </Card>
    );
};
