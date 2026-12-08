import {Link} from "react-router-dom";
import {Box, Card, IconButton, Tooltip, Typography} from "@mui/material";
import {MoreVert} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getDifficultyTagProps, getProblemDetailUrl, getStatusTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const ProblemCardItem = ({
    problem,
    pathname,
    onAction,
    currentUserId = null,
    canViewInternalDetails = false,
    hideStatusBadge = false,
    hideTopic = false
}) => {
    const diffProps = getDifficultyTagProps(problem.difficulty);
    const statusProps = getStatusTagProps(problem.status);
    const topicText = problem.topics?.map((t) => t.name).join(", ") || getTopicLabel(problem.topic);
    const isMine = currentUserId != null && problem.author?.id != null && String(problem.author.id) === String(currentUserId);
    const authorDisplay = problem.author?.name ? (isMine ? `${problem.author.name} (Bạn)` : problem.author.name) : null;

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
                            {!hideStatusBadge && (
                                <TagBadge color={statusProps.color} size="small">
                                    {statusProps.textLabel}
                                </TagBadge>
                            )}
                            <TagBadge color={(problem.visibility || "PUBLIC") === "PUBLIC" ? "success" : "warning"} size="small">
                                {(problem.visibility || "PUBLIC") === "PUBLIC" ? "Công khai" : "Nội bộ"}
                            </TagBadge>
                        </>
                    )}
                </Box>
            </Box>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1.5, mt: 1}}>
                {!hideTopic && (
                    <Tooltip title={topicText} placement="top" arrow disableInteractive>
                        <Typography variant="caption" noWrap sx={{color: "text.secondary", maxWidth: "55%"}}>
                            Chủ đề: <Box component="span" sx={{color: "text.primary", fontWeight: 500}}>{topicText}</Box>
                        </Typography>
                    </Tooltip>
                )}
                {canViewInternalDetails && (
                    <Typography variant="caption" noWrap sx={{color: "text.secondary", flexShrink: 0}}>
                        {authorDisplay ? `Tác giả: ${authorDisplay}` : `Cập nhật: ${formatDateTime(problem.updatedAt || problem.createdAt)}`}
                    </Typography>
                )}
            </Box>
        </Card>
    );
};