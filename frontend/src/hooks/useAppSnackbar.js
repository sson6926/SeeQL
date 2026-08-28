import { useSnackbar } from "notistack";

export const useAppSnackbar = () => {
    const { enqueueSnackbar, closeSnackbar } = useSnackbar();

    return {
        showSuccess: (message, options = {}) =>
            enqueueSnackbar(message, { variant: "success", ...options }),

        showError: (message, options = {}) =>
            enqueueSnackbar(message, { variant: "error", ...options }),

        showWarning: (message, options = {}) =>
            enqueueSnackbar(message, { variant: "warning", ...options }),

        showInfo: (message, options = {}) =>
            enqueueSnackbar(message, { variant: "info", ...options }),

        close: closeSnackbar,
    };
};