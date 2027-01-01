import {Link} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {ArrowBack, CheckCircleOutlined, DeleteOutlined, EditOutlined} from "@mui/icons-material";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";

export const ProblemDetailHeader = ({problem, badges, permissions, actions}) => {
    const {statusProps, diffProps} = badges;
    const {canEdit, canDelete, canViewInternalDetails} = permissions;
    const {onBack, onDelete, onPublish, isPublishing = false, editUrl} = actions;
    const canPublish = canEdit && problem.status !== PROBLEM_STATUS.PUBLISHED && Boolean(onPublish);

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {xs: "column", lg: "row"},
                justifyContent: "space-between",
                alignItems: {xs: "stretch", lg: "center"},
                gap: 2,
                mb: 2,
                flexShrink: 0
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 2, minWidth: 0}}>
                <TooltipButton
                    title="Quay lại danh sách bài tập"
                    variant="outlined"
                    size="small"
                    onClick={onBack}
                    sx={{
                        minWidth: 40,
                        width: 40,
                        height: 40,
                        borderRadius: 1.5,
                        borderColor: "divider",
                        color: "text.primary",
                        flexShrink: 0
                    }}
                >
                    <ArrowBack sx={{fontSize: 20}} />
                </TooltipButton>

                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}, wordBreak: "break-word"}}>
                            {problem.title}
                        </Typography>
                        {canViewInternalDetails && (
                            <TagBadge color={statusProps.color} size="small">
                                {statusProps.label}
                            </TagBadge>
                        )}
                        <TagBadge color={diffProps.color} size="small">
                            {diffProps.label}
                        </TagBadge>
                        {canViewInternalDetails && problem.author?.name && (
                            <Typography variant="caption" sx={{color: "text.secondary", ml: 0.5}}>
                                Tác giả: <Box component="span" sx={{color: "text.primary", fontWeight: 600}}>{problem.author.name}</Box>
                            </Typography>
                        )}
                    </Box>
                </Box>
            </Box>

            <Box sx={{display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap", width: {xs: "100%", md: "auto"}}}>
                {canDelete && (
                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteOutlined />}
                        onClick={onDelete}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            borderRadius: 1.5,
                            fontWeight: 600,
                            textTransform: "none",
                            borderColor: "divider",
                            "&:hover": {
                                borderColor: "error.main",
                                backgroundColor: "action.hover"
                            }
                        }}
                    >
                        Xóa bài tập
                    </Button>
                )}

                {canPublish && (
                    <Button
                        variant="contained"
                        color="success"
                        startIcon={<CheckCircleOutlined />}
                        onClick={onPublish}
                        disabled={isPublishing}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            borderRadius: 1.5,
                            fontWeight: 600,
                            textTransform: "none",
                            boxShadow: "none",
                            px: 2.5
                        }}
                    >
                        {isPublishing ? "Đang xuất bản..." : "Xuất bản bài tập"}
                    </Button>
                )}

                {canEdit && (
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<EditOutlined />}
                        component={Link}
                        to={editUrl}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            borderRadius: 1.5,
                            fontWeight: 600,
                            textTransform: "none",
                            boxShadow: "none",
                            px: 2.5
                        }}
                    >
                        Chỉnh sửa bài tập
                    </Button>
                )}
            </Box>
        </Box>
    );
};