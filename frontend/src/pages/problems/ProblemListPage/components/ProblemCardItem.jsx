import {Link} from "react-router-dom";
import {Box, Card, IconButton, Typography} from "@mui/material";
import {MoreVert} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getDifficultyTagProps, getProblemDetailUrl, getStatusTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const ProblemCardItem = ({problem, pathname, onAction, canViewInternalDetails = false}) => {
    const diffProps = getDifficultyTagProps(problem.difficulty);
    const statusProps = getStatusTagProps(problem.status);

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
            <Box>
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1, mb: 1.5}}>
                    <Typography
                        component={Link}
                        to={getProblemDetailUrl(problem.slug || problem.id, pathname)}
                        sx={{
                            color: "text.primary",
                            textDecoration: "none",
                            fontWeight: 600,
                            fontSize: "0.9375rem",
                            lineHeight: 1.4,
                            "&:hover": {
                                color: "primary.main",
                                textDecoration: "underline"
                            }
                        }}
                    >
                        {problem.title}
                    </Typography>

                    {onAction && (
                        <IconButton
                            size="small"
                            onClick={(e) => onAction(e, problem)}
                            aria-label="Thao tác"
                            sx={{color: "text.secondary", mt: -0.5, mr: -0.5}}
                        >
                            <MoreVert fontSize="small" />
                        </IconButton>
                    )}
                </Box>

                <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mb: 1.5}}>
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                    {canViewInternalDetails && (
                        <>
                            <TagBadge color={statusProps.color} size="small">
                                {statusProps.textLabel}
                            </TagBadge>
                            <TagBadge color={(problem.visibility || "PUBLIC") === "PUBLIC" ? "success" : "warning"} size="small">
                                {(problem.visibility || "PUBLIC") === "PUBLIC" ? "Công khai" : "Chỉ cho kỳ thi"}
                            </TagBadge>
                        </>
                    )}
                </Box>
            </Box>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1}}>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Chủ đề: <Box component="span" sx={{color: "text.primary", fontWeight: 500}}>{problem.topics?.map((t) => t.name).join(", ") || getTopicLabel(problem.topic)}</Box>
                </Typography>
                {canViewInternalDetails && (
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {problem.author?.name ? `Tác giả: ${problem.author.name}` : `Cập nhật: ${formatDateTime(problem.updatedAt || problem.createdAt)}`}
                    </Typography>
                )}
            </Box>
        </Card>
    );
};