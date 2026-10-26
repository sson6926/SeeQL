import {Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, List, ListItem, Typography} from "@mui/material";
import {AssignmentOutlined, Close, LinkOffOutlined} from "@mui/icons-material";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getTopicProblems, removeProblemFromTopic} from "@services/topicService.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getStatusTagProps} from "@utils/problem/problemHelpers.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const TopicProblemsDialog = ({
    open = false,
    onClose,
    topic = null
}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const {data: problemsData, isLoading} = useQuery({
        queryKey: ["topicProblems", topic?.id],
        queryFn: () => getTopicProblems(topic.id),
        enabled: Boolean(open && topic?.id)
    });

    const removeMutation = useMutation({
        mutationFn: ({topicId, problemId}) => removeProblemFromTopic(topicId, problemId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["topicProblems", topic?.id]});
            queryClient.invalidateQueries({queryKey: ["topics"]});
            showSuccess("Đã gỡ bài tập khỏi chủ đề thành công!");
        },
        onError: () => {
            showError("Có lỗi xảy ra khi gỡ bài tập khỏi chủ đề!");
        }
    });

    const problems = Array.isArray(problemsData)
        ? problemsData
        : (Array.isArray(problemsData?.data?.content)
            ? problemsData.data.content
            : (Array.isArray(problemsData?.data)
                ? problemsData.data
                : (Array.isArray(problemsData?.content) ? problemsData.content : [])));

    const handleRemoveProblem = (problemId) => {
        if (!topic?.id || !problemId) return;
        removeMutation.mutate({topicId: topic.id, problemId});
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="topic-problems-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 680,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle
                id="topic-problems-dialog-title"
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 0,
                    mb: 2
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                    <AssignmentOutlined sx={{color: "primary.main", fontSize: 24}} />
                    <Typography variant="h6" sx={{fontWeight: 700, fontSize: "1.125rem"}}>
                        Bài tập thuộc chủ đề: {topic?.name}
                    </Typography>
                </Box>
                <IconButton size="small" onClick={onClose} sx={{color: "text.secondary"}}>
                    <Close sx={{fontSize: 20}} />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 2, maxHeight: "calc(80vh - 120px)", overflowY: "auto"}}>
                {isLoading ? (
                    <Box sx={{display: "flex", justifyContent: "center", py: 4}}>
                        <CircularProgress size={32} />
                    </Box>
                ) : problems.length === 0 ? (
                    <Box sx={{py: 4, textAlign: "center"}}>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Chưa có bài tập nào được gán vào chủ đề này.
                        </Typography>
                    </Box>
                ) : (
                    <List disablePadding sx={{display: "flex", flexDirection: "column", gap: 1}}>
                        {problems.map((prob) => {
                            const diffProps = getDifficultyTagProps(prob.difficulty);

                            return (
                                <ListItem
                                    key={prob.id}
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 1.5,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        backgroundColor: "background.default",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    }}
                                >
                                    <Box sx={{minWidth: 0, pr: 1.5}}>
                                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                            {prob.title || "Chưa đặt tiêu đề"}
                                        </Typography>
                                        <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mt: 0.5}}>
                                            {prob.slug && (
                                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                    {prob.slug}
                                                </Typography>
                                            )}
                                            {prob.difficulty && (
                                                <TagBadge color={diffProps.color} size="small">
                                                    {diffProps.label}
                                                </TagBadge>
                                            )}
                                            {prob.status && (
                                                <TagBadge color={getStatusTagProps(prob.status).color} size="small">
                                                    {getStatusTagProps(prob.status).textLabel}
                                                </TagBadge>
                                            )}
                                            <TagBadge color={(prob.visibility || "PUBLIC") === "PUBLIC" ? "success" : "warning"} size="small">
                                                {(prob.visibility || "PUBLIC") === "PUBLIC" ? "Công khai" : "Chỉ cho kỳ thi"}
                                            </TagBadge>
                                        </Box>
                                    </Box>

                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="error"
                                        startIcon={<LinkOffOutlined sx={{fontSize: 16}} />}
                                        disabled={removeMutation.isPending}
                                        onClick={() => handleRemoveProblem(prob.id)}
                                        sx={{
                                            borderRadius: 1,
                                            textTransform: "none",
                                            fontSize: "0.75rem",
                                            py: 0.25,
                                            px: 1,
                                            whiteSpace: "nowrap"
                                        }}
                                    >
                                        Gỡ
                                    </Button>
                                </ListItem>
                            );
                        })}
                    </List>
                )}
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end"}}>
                <Button
                    onClick={onClose}
                    variant="text"
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary"
                    }}
                >
                    Đóng
                </Button>
            </DialogActions>
        </Dialog>
    );
};
