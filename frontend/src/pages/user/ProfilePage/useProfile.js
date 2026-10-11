import {useCallback, useEffect, useMemo} from "react";
import {useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getMe, getUserById, updateUser} from "@services/userService.js";
import {changePassword} from "@services/authService.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";

export const useProfile = () => {
    const {id} = useParams();
    const queryClient = useQueryClient();
    const {user: authUser, setAuth, token} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const editDialog = useDialog();

    const isOwnProfile = useMemo(() => !id || String(id) === String(authUser?.id), [id, authUser]);

    const queryKey = useMemo(() => ["user-profile", isOwnProfile ? "me" : id], [isOwnProfile, id]);

    const {data: responseData, isLoading, isError, error} = useQuery({
        queryKey,
        queryFn: () => (isOwnProfile ? getMe() : getUserById(id))
    });

    useEffect(() => {
        if (isLoading) {
            showLoadingBackdrop();
        } else {
            hideLoadingBackdrop();
        }
        return () => hideLoadingBackdrop();
    }, [isLoading, showLoadingBackdrop, hideLoadingBackdrop]);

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

    const changePasswordMutation = useMutation({
        mutationFn: changePassword,
        onSuccess: () => {
            showSuccess("Đổi mật khẩu thành công!");
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi đổi mật khẩu!";
            showError(message);
        }
    });

    const handleSaveProfile = useCallback((userId, formData) => {
        updateMutation.mutate({userId: userId || userProfile?.id, formData});
    }, [updateMutation, userProfile?.id]);

    const handleChangePassword = useCallback(async (data) => {
        return changePasswordMutation.mutateAsync(data);
    }, [changePasswordMutation]);

    return {
        userProfile,
        isOwnProfile,
        isLoading,
        isError,
        error,
        editDialog,
        isUpdating: updateMutation.isPending,
        isChangingPassword: changePasswordMutation.isPending,
        handleSaveProfile,
        handleChangePassword
    };
};
