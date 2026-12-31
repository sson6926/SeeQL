import {useCallback, useEffect} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {deleteUserAvatar, getMe, updateUser, uploadUserAvatar} from "@services/userService.js";
import {changePassword} from "@services/authService.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";

const ALLOWED_AVATAR_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024;

export const useProfile = () => {
    const queryClient = useQueryClient();
    const {user: authUser, updateAuthUser} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const editDialog = useDialog();

    const isOwnProfile = true;

    const {data: responseData, isLoading, isError, error} = useQuery({
        queryKey: ["user-profile", "me"],
        queryFn: () => getMe()
    });

    useEffect(() => {
        if (isLoading) {
            showLoadingBackdrop();
        } else {
            hideLoadingBackdrop();
        }
        return () => hideLoadingBackdrop();
    }, [isLoading, showLoadingBackdrop, hideLoadingBackdrop]);

    const userProfile = responseData?.data || authUser || null;

    const syncUserCache = useCallback((updatedUser) => {
        queryClient.invalidateQueries({queryKey: ["user-profile"]});
        queryClient.invalidateQueries({queryKey: ["users"]});
        if (isOwnProfile && updatedUser) {
            updateAuthUser({
                name: updatedUser.name,
                email: updatedUser.email,
                avatarUrl: updatedUser.avatarUrl ?? null,
                roles: updatedUser.roles
            });
        }
    }, [isOwnProfile, queryClient, updateAuthUser]);

    const updateMutation = useMutation({
        mutationFn: ({userId, formData}) => updateUser(userId, formData),
        onSuccess: (updatedData) => {
            syncUserCache(updatedData?.data);
            showSuccess("Đã cập nhật thông tin thành công!");
            editDialog.closeDialog();
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật thông tin!");
        }
    });

    const uploadAvatarMutation = useMutation({
        mutationFn: ({userId, file}) => uploadUserAvatar(userId, file),
        onSuccess: (updatedData) => {
            syncUserCache(updatedData?.data);
            showSuccess("Đã cập nhật ảnh đại diện!");
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Không thể tải ảnh đại diện lên!";
            showError(message);
        }
    });

    const deleteAvatarMutation = useMutation({
        mutationFn: (userId) => deleteUserAvatar(userId),
        onSuccess: (updatedData) => {
            syncUserCache(updatedData?.data);
            showSuccess("Đã gỡ ảnh đại diện!");
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Không thể gỡ ảnh đại diện!";
            showError(message);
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

    const handleUploadAvatar = useCallback((file) => {
        if (!file || !userProfile?.id) return;
        if (!ALLOWED_AVATAR_TYPES.has(file.type)) {
            showError("Vui lòng chọn ảnh định dạng JPG, PNG hoặc WebP.");
            return;
        }
        if (file.size > MAX_AVATAR_SIZE_BYTES) {
            showError("Dung lượng ảnh không được vượt quá 5 MB.");
            return;
        }
        uploadAvatarMutation.mutate({userId: userProfile.id, file});
    }, [showError, uploadAvatarMutation, userProfile?.id]);

    const handleDeleteAvatar = useCallback(() => {
        if (!userProfile?.id) return;
        deleteAvatarMutation.mutate(userProfile.id);
    }, [deleteAvatarMutation, userProfile?.id]);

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
        isUploadingAvatar: uploadAvatarMutation.isPending,
        isDeletingAvatar: deleteAvatarMutation.isPending,
        isChangingPassword: changePasswordMutation.isPending,
        handleSaveProfile,
        handleUploadAvatar,
        handleDeleteAvatar,
        handleChangePassword
    };
};
