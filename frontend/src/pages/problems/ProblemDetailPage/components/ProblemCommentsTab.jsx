import {useState} from "react";
import {Alert, Box, Button, LinearProgress, Stack, TextField, Typography} from "@mui/material";
import {useInfiniteQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {createProblemComment, deleteProblemComment, getProblemComments, updateProblemComment} from "@services/commentService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {DeleteConfirmDialog} from "@ui/modal/DeleteConfirmDialog.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const MAX_COMMENT_LENGTH = 2000;

const CommentForm = ({value, onChange, onSubmit, onCancel, isPending, disabled}) => {
    const isEditing = Boolean(onCancel);
    const content = value.trim();

    const handleSubmit = (event) => {
        event.preventDefault();
        if (content && value.length <= MAX_COMMENT_LENGTH && !disabled) {
            onSubmit(content);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <TextField
                label={isEditing ? "Sửa bình luận" : "Viết bình luận"}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                multiline
                minRows={3}
                fullWidth
                size="small"
                slotProps={{htmlInput: {maxLength: MAX_COMMENT_LENGTH, readOnly: isPending}}}
            />
            <Stack direction="row" spacing={1} sx={{justifyContent: "flex-end", mt: 1}}>
                {isEditing && <Button onClick={onCancel} disabled={isPending}>Hủy</Button>}
                <Button
                    type="submit"
                    variant="contained"
                    size="small"
                    loading={isPending}
                    disabled={!content || value.length > MAX_COMMENT_LENGTH || disabled}
                >
                    {isEditing ? "Lưu" : "Đăng bình luận"}
                </Button>
            </Stack>
        </Box>
    );
};

export const ProblemCommentsTab = ({problemId, isVisible}) => {
    const userId = useAuthStore((state) => state.user?.id);
    const queryClient = useQueryClient();
    const {showError} = useAppSnackbar();
    const [draft, setDraft] = useState("");
    const [edit, setEdit] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const queryKey = ["problem-comments", problemId];
    const commentsQuery = useInfiniteQuery({
        queryKey,
        enabled: isVisible,
        initialPageParam: 0,
        queryFn: ({pageParam, signal}) => getProblemComments(problemId, pageParam, signal),
        getNextPageParam: (page) => page.last ? undefined : page.page + 1
    });

    const refreshComments = () => queryClient.invalidateQueries({queryKey});
    const createComment = useMutation({
        mutationFn: (content) => createProblemComment(problemId, content),
        onSuccess: () => {
            setDraft("");
            return refreshComments();
        },
        onError: () => showError("Không thể đăng bình luận. Vui lòng thử lại.")
    });
    const updateComment = useMutation({
        mutationFn: ({id, content}) => updateProblemComment(id, content),
        onSuccess: () => {
            setEdit(null);
            return refreshComments();
        },
        onError: () => showError("Không thể lưu bình luận. Vui lòng thử lại.")
    });
    const deleteComment = useMutation({
        mutationFn: deleteProblemComment,
        onSuccess: refreshComments,
        onError: () => showError("Không thể xóa bình luận. Vui lòng thử lại.")
    });

    const isMutating = createComment.isPending || updateComment.isPending || deleteComment.isPending;
    const comments = commentsQuery.data?.pages.flatMap((page) => page.content) ?? [];

    return (
        <Stack spacing={2} sx={{p: 2}}>
            <CommentForm
                value={draft}
                onChange={setDraft}
                onSubmit={createComment.mutate}
                isPending={createComment.isPending}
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

            {comments.map((comment) => (
                <Box
                    key={comment.id}
                    component="article"
                    sx={{borderTop: "1px solid", borderColor: "divider", pt: 1.5}}
                >
                    <Stack direction="row" spacing={1} sx={{alignItems: "baseline", flexWrap: "wrap", mb: 0.75}}>
                        <Typography variant="subtitle2" sx={{overflowWrap: "anywhere"}}>{comment.userName}</Typography>
                        <Typography variant="caption" color="text.secondary">{formatDateTime(comment.createdAt)}</Typography>
                    </Stack>
                    {edit?.id === comment.id ? (
                        <CommentForm
                            value={edit.content}
                            onChange={(content) => setEdit({...edit, content})}
                            onSubmit={(content) => updateComment.mutate({id: comment.id, content})}
                            onCancel={() => setEdit(null)}
                            isPending={updateComment.isPending}
                            disabled={isMutating}
                        />
                    ) : (
                        <>
                            <Typography variant="body2" sx={{whiteSpace: "pre-wrap", overflowWrap: "anywhere"}}>
                                {comment.content}
                            </Typography>
                            {String(userId) === String(comment.userId) && (
                                <Stack direction="row" spacing={0.5} sx={{mt: 0.5}}>
                                    <Button size="small" disabled={isMutating} onClick={() => setEdit({id: comment.id, content: comment.content})}>
                                        Sửa
                                    </Button>
                                    <Button size="small" color="error" disabled={isMutating} onClick={() => setDeleteId(comment.id)}>
                                        Xóa
                                    </Button>
                                </Stack>
                            )}
                        </>
                    )}
                </Box>
            ))}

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
                open={deleteId !== null}
                onClose={() => setDeleteId(null)}
                onConfirm={() => deleteComment.mutate(deleteId)}
                entityLabel="bình luận"
                description="Bình luận sẽ bị xóa vĩnh viễn."
            />
        </Stack>
    );
};
