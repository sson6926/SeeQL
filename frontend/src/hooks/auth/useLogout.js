import {useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {logout} from "@services/authService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {ROOT_PATH} from "@constants/routePaths.js";
import {DefaultStrings} from "@constants/defaultStrings.js";

export const useLogout = () => {
    const navigate = useNavigate();
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const [loading, setLoading] = useState(false);
    const isSubmitting = useRef(false);
    const {showError, showSuccess} = useAppSnackbar();

    const handleLogout = async () => {
        if (isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);

        try {
            showLoadingBackdrop();
            await logout();
            navigate(ROOT_PATH, {replace: true});
            clearAuth();
            showSuccess(DefaultStrings.LOGOUT_SUCCESS);
        } catch (_error) {
            navigate(ROOT_PATH, {replace: true});
            clearAuth();
            showError(DefaultStrings.LOGOUT_FAILED);
        } finally {
            hideLoadingBackdrop();
            setLoading(false);
            isSubmitting.current = false;
        }
    };

    return {
        handleLogout,
        loading,
    };
};
