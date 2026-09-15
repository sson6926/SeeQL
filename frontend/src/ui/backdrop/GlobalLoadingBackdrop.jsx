import {Backdrop, CircularProgress, Typography} from "@mui/material";
import {useLoadingBackdropStore} from "@stores/useLoadingBackdropStore.js";
import {DefaultStrings} from "@constants/defaultStrings.js";

export const GlobalLoadingBackdrop = () => {
    const open = useLoadingBackdropStore((state) => state.open);

    return (
        <Backdrop
            open={open}
            sx={{
                color: "common.white",
                zIndex: (theme) => theme.zIndex.modal + 999,
                display: "flex",
                flexDirection: "column",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)"
            }}
        >
            <CircularProgress color="inherit" sx={{marginBottom: 3}} aria-label="Đang tải dữ liệu" />
            <Typography variant="subtitle1">{DefaultStrings.LOADING}</Typography>
        </Backdrop>
    );
};