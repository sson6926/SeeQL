import {useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getSessions, logoutOtherSessions, revokeSession} from "@services/authService.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const AUTH_SESSIONS_QUERY_KEY = ["auth-sessions"];

export const useUserSessions = ({enabled = true} = {}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const [revokingFamilyId, setRevokingFamilyId] = useState(null);

    const {data, isLoading, isError, refetch, isFetching} = useQuery({
        queryKey: AUTH_SESSIONS_QUERY_KEY,
        queryFn: getSessions,
        enabled,
        staleTime: 15_000
    });

    const sessions = Array.isArray(data?.data) ? data.data : [];
    const otherSessionsCount = sessions.filter((session) => !session.current).length;

    const revokeMutation = useMutation({
        mutationFn: async (familyId) => {
            setRevokingFamilyId(familyId);
            return revokeSession(familyId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: AUTH_SESSIONS_QUERY_KEY});
            showSuccess("Đã đăng xuất thiết bị thành công!");
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Không thể đăng xuất thiết bị này!";
            showError(message);
        },
        onSettled: () => {
            setRevokingFamilyId(null);
        }
    });

    const logoutOthersMutation = useMutation({
        mutationFn: logoutOtherSessions,
        onSuccess: (response) => {
            queryClient.invalidateQueries({queryKey: AUTH_SESSIONS_QUERY_KEY});
            const count = response?.data?.revokedCount ?? 0;
            if (count > 0) {
                showSuccess(`Đã đăng xuất ${count} thiết bị khác!`);
            } else {
                showSuccess("Không có thiết bị nào khác đang đăng nhập.");
            }
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Không thể đăng xuất các thiết bị khác!";
            showError(message);
        }
    });

    return {
        sessions,
        otherSessionsCount,
        isLoading,
        isFetching,
        isError,
        refetch,
        revokingFamilyId,
        isLoggingOutOthers: logoutOthersMutation.isPending,
        handleRevokeSession: (familyId) => revokeMutation.mutate(familyId),
        handleLogoutOthers: () => logoutOthersMutation.mutateAsync()
    };
};
