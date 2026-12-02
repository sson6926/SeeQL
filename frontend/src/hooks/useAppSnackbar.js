import {useCallback} from "react";
import {useSnackbar} from "notistack";

export const useAppSnackbar = () => {
    const {enqueueSnackbar, closeSnackbar} = useSnackbar();

    const showSuccess = useCallback((message, options = {}) => {
        enqueueSnackbar(message, {variant: "success", ...options});
    }, [enqueueSnackbar]);

    const showError = useCallback((message, options = {}) => {
        enqueueSnackbar(message, {variant: "error", ...options});
    }, [enqueueSnackbar]);

    const showWarning = useCallback((message, options = {}) => {
        enqueueSnackbar(message, {variant: "warning", ...options});
    }, [enqueueSnackbar]);

    const showInfo = useCallback((message, options = {}) => {
        enqueueSnackbar(message, {variant: "info", ...options});
    }, [enqueueSnackbar]);

    const close = useCallback((key) => {
        closeSnackbar(key);
    }, [closeSnackbar]);

    return {
        showSuccess,
        showError,
        showWarning,
        showInfo,
        close
    };
};