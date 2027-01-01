import {useState} from "react";
import {Alert, Box, Button, LinearProgress, Stack, Typography} from "@mui/material";
import {useInfiniteQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {createProblemComment, deleteProblemComment, getProblemComments, updateProblemComment} from "@services/commentService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {DeleteConfirmDialog} from "@ui/modal/DeleteConfirmDialog.jsx";
import {CommentForm} from "./CommentForm.jsx";
import {CommentItem} from "./CommentItem.jsx";

export const ProblemCommentsTab = ({problemId, isVisible}) => {
    const userId = useAuthStore((state) => state.user?.id);
    const queryClient = useQueryClient();
    const {showError} = useAppSnackbar();
    const [replyTo, setReplyTo] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const queryKey = ["problem-comments", problemId];
    const commentsQuery = useInfiniteQuery({
        queryKey: [...queryKey, "threads"],
        enabled: isVisible,
        initialPageParam: 0,
        queryFn: ({pageParam, signal}) => getProblemComments(problemId, pageParam, signal),
        getNextPageParam: (page) => page.last ? undefined : page.page + 1
    });

    const refreshComments = () => queryClient.invalidateQueries({queryKey});
    const createComment = useMutation({
        mutationFn: ({content, parentId}) => createProblemComment(problemId, content, parentId),
        onSuccess: refreshComments,
        onError: () => showError("Không thể đăng bình luận. Vui lòng thử lại.")
    });
    const updateComment = useMutation({
        mutationFn: ({id, content}) => updateProblemComment(id, content),
        onSuccess: refreshComments,
        onError: () => showError("Không thể lưu bình luận. Vui lòng thử lại.")
    });
    const deleteComment = useMutation({
        mutationFn: deleteProblemComment,
        onSuccess: refreshComments,
        onError: () => showError("Không thể xóa bình luận. Vui lòng thử lại.")
    });

    const isMutating = createComment.isPending || updateComment.isPending || deleteComment.isPending;
    const comments = commentsQuery.data?.pages.flatMap((page) => page.content) ?? [];

    const itemProps = {
        userId,
        disabled: isMutating,
        onReply: setReplyTo,
        onDelete: setDeleteTarget,
        onEdit: (id, content, onSuccess) => updateComment.mutate({id, content}, {onSuccess})
    };

    return (
        <Stack spacing={2} sx={{p: 2}}>
            <CommentForm
                placeholder="Viết bình luận của bạn..."
                submitLabel="Đăng bình luận"
                onSubmit={(content, reset) => createComment.mutate({content}, {onSuccess: reset})}
                disabled={isMutating || !userId}
            />

            {commentsQuery.isLoading && <LinearProgress aria-label="Đang tải bình luận" />}
            {commentsQuery.isError && !commentsQuery.isFetchNextPageError && (
                <Alert severity="error" action={
                    <Button color="inherit" size="small" onClick={() => commentsQuery.refetch()}>Thử lại</Button>
                }>
                    Không thể tải bình luận.
                </Alert>
            )}
            {commentsQuery.isSuccess && comments.length === 0 && (
                <Typography variant="body2" color="text.secondary">Chưa có bình luận nào.</Typography>
            )}

            {comments.map((comment) => {
                const replying = (replyTo?.parentId ?? replyTo?.id) === comment.id;
                return (
                    <Box key={comment.id} sx={{borderTop: "1px solid", borderColor: "divider", pt: 2}}>
                        <CommentItem comment={comment} {...itemProps} />
                        {(comment.replies?.length > 0 || replying) && (
                            <Stack spacing={1.5} sx={{ml: 2, pl: {xs: 1.5, sm: 3}, mt: 1, borderLeft: "1px solid", borderColor: "divider"}}>
                                {comment.replies?.map((reply) => (
                                    <CommentItem key={reply.id} comment={reply} {...itemProps} />
                                ))}
                                {replying && (
                                    <CommentForm
                                        key={`reply-form-${replyTo.id}`}
                                        placeholder={`Trả lời ${replyTo.userName}...`}
                                        initialValue={replyTo.parentId ? `@${replyTo.userName} ` : ""}
                                        submitLabel="Gửi trả lời"
                                        disabled={isMutating}
                                        onCancel={() => setReplyTo(null)}
                                        onSubmit={(content) => createComment.mutate(
                                            {content, parentId: comment.id},
                                            {onSuccess: () => setReplyTo(null)}
                                        )}
                                    />
                                )}
                            </Stack>
                        )}
                    </Box>
                );
            })}

            {commentsQuery.hasNextPage && (
                <Button
                    size="small"
                    loading={commentsQuery.isFetchingNextPage}
                    disabled={commentsQuery.isFetching || isMutating}
                    onClick={() => commentsQuery.fetchNextPage()}
                    sx={{alignSelf: "center"}}
                >
                    {commentsQuery.isFetchNextPageError ? "Thử tải lại" : "Xem thêm bình luận"}
                </Button>
            )}

            <DeleteConfirmDialog
                open={deleteTarget !== null}
                onClose={() => setDeleteTarget(null)}
                onConfirm={() => deleteComment.mutate(deleteTarget.id)}
                entityLabel="bình luận"
                description={deleteTarget?.replies?.length
                    ? "Các phản hồi sẽ được giữ lại dưới dạng bình luận độc lập."
                    : "Bình luận sẽ bị xóa vĩnh viễn."}
            />
        </Stack>
    );
};
