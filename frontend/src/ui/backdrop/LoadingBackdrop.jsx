import {Backdrop, CircularProgress, Typography} from "@mui/material";
import {DefaultStrings} from "@constants/defaultStrings.js";

export const LoadingBackdrop = ({
    open = false,
    message = DefaultStrings.LOADING,
    zIndex
}) => (
    <Backdrop
        open={open}
        sx={{
            color: "common.white",
            zIndex: zIndex || ((theme) => theme.zIndex.modal + 999),
            display: "flex",
            flexDirection: "column",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)"
        }}
    >
        <CircularProgress color="inherit" sx={{mb: 3}} aria-label="Đang tải dữ liệu" />
        {message && <Typography variant="subtitle1">{message}</Typography>}
    </Backdrop>
);
