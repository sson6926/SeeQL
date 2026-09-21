import {useCallback, useMemo} from "react";
import {useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getCurrentUser, getUserById, updateUser} from "@services/userService.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const useProfile = () => {
    const {id} = useParams();
    const queryClient = useQueryClient();
    const {user: authUser, setAuth, token} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();
    const editDialog = useDialog();

    const isOwnProfile = useMemo(() => !id || String(id) === String(authUser?.id), [id, authUser]);

    const queryKey = useMemo(() => ["user-profile", isOwnProfile ? "me" : id], [isOwnProfile, id]);

    const {data: responseData, isLoading, isError, error} = useQuery({
        queryKey,
        queryFn: () => (isOwnProfile ? getCurrentUser() : getUserById(id))
    });

    const userProfile = responseData?.data || (isOwnProfile ? authUser : null);

    const updateMutation = useMutation({
        mutationFn: ({userId, formData}) => updateUser(userId, formData),
        onSuccess: (updatedData) => {
            queryClient.invalidateQueries({queryKey: ["user-profile"]});
            queryClient.invalidateQueries({queryKey: ["users"]});
            if (isOwnProfile && updatedData?.data) {
                setAuth({user: {...authUser, ...updatedData.data}, token});
            }
            showSuccess("Đã cập nhật thông tin thành công!");
            editDialog.closeDialog();
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật thông tin!");
        }
    });

    const handleSaveProfile = useCallback((userId, formData) => {
        updateMutation.mutate({userId: userId || userProfile?.id, formData});
    }, [updateMutation, userProfile?.id]);

    return {
        userProfile,
        isOwnProfile,
        isLoading,
        isError,
        error,
        editDialog,
        isUpdating: updateMutation.isPending,
        handleSaveProfile
    };
};
