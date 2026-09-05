import {createContext, useCallback, useRef, useState} from "react";
import {Backdrop, CircularProgress, Typography} from "@mui/material";
import {DefaultStrings} from "@constants/defaultStrings.js";

// eslint-disable-next-line react-refresh/only-export-components
export const LoadingBackdropContext = createContext();

export const LoadingBackdropProvider = ({children}) => {
    const [open, setOpen] = useState(false);

    const minTimeRef = useRef(0);

    const showLoadingBackdrop = useCallback(() => {
        setOpen(true);
        minTimeRef.current = Date.now();
    }, []);

    const hideLoadingBackdrop = useCallback(() => {
        const elapsed = Date.now() - minTimeRef.current;
        const remaining = 200 - elapsed;

        if (remaining > 0) {
            setTimeout(() => setOpen(false), remaining);
        } else {
            setOpen(false);
        }
    }, []);

    return (
        <LoadingBackdropContext.Provider value={{showLoadingBackdrop, hideLoadingBackdrop}}>
            {children}

            <Backdrop
                open={open}
                sx={{
                    color: "#fff",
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
        </LoadingBackdropContext.Provider>
    );
};