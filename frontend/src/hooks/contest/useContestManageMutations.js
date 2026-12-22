import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {CONTEST_STATUS} from "@constants/contestConstants.js";
import {deleteContest, getAdminContestById, updateContest} from "@services/contestService.js";

const toPayloadTime = (value) => dayjs(value).format("YYYY-MM-DDTHH:mm:ss");

export const useContestManageMutations = ({onDeleted} = {}) => {
    const queryClient = useQueryClient();
    const {enqueueSnackbar} = useSnackbar();

    const cancelMutation = useMutation({
        mutationFn: async (contest) => {
            let detail = contest;
            try {
                const res = await getAdminContestById(contest.id);
                if (res?.data) detail = res.data;
            } catch {
                detail = contest;
            }
            return updateContest(contest.id, {
                title: detail.title,
                slug: detail.slug,
                description: detail.description || null,
                mode: detail.mode,
                status: CONTEST_STATUS.CANCELLED,
                visibility: detail.visibility,
                password: null,
                startTime: toPayloadTime(detail.startTime),
                endTime: toPayloadTime(detail.endTime),
                freezeTime: detail.freezeTime ? toPayloadTime(detail.freezeTime) : null
            });
        },
        onSuccess: () => {
            enqueueSnackbar("Đã hủy kỳ thi.", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
            queryClient.invalidateQueries({queryKey: ["adminContest"]});
        },
        onError: (err) => {
            enqueueSnackbar(err?.response?.data?.message || "Không thể hủy kỳ thi.", {variant: "error"});
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (contestId) => deleteContest(contestId),
        onSuccess: () => {
            enqueueSnackbar("Đã xóa kỳ thi.", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            onDeleted?.();
        },
        onError: (err) => {
            enqueueSnackbar(err?.response?.data?.message || "Không thể xóa kỳ thi.", {variant: "error"});
        }
    });

    return {cancelMutation, deleteMutation};
};