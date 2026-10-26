import {create} from "zustand";

let minTime = 0;
let hideTimer = null;

export const useLoadingBackdropStore = create((set) => ({
    open: false,

    showLoadingBackdrop: () => {
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        minTime = Date.now();
        set({open: true});
    },

    hideLoadingBackdrop: () => {
        const elapsed = Date.now() - minTime;
        const remaining = 200 - elapsed;

        if (remaining > 0) {
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                set({open: false});
                hideTimer = null;
            }, remaining);
        } else {
            set({open: false});
        }
    }
}));

export const useLoadingBackdrop = () => {
    const open = useLoadingBackdropStore((state) => state.open);
    const showLoadingBackdrop = useLoadingBackdropStore((state) => state.showLoadingBackdrop);
    const hideLoadingBackdrop = useLoadingBackdropStore((state) => state.hideLoadingBackdrop);

    return {
        open,
        showLoadingBackdrop,
        hideLoadingBackdrop
    };
};
