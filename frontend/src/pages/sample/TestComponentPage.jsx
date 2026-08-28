import {Box, Button, Typography} from "@mui/material";
import {NavbarLayout} from "../../layouts/NavbarLayout.jsx";
import {HOME_NAV_CONFIG} from "@pages/auth/homeNavbarConfig.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@hooks/useLoadingBackdrop.js";
import {useState, useRef} from "react";

export const TestComponentPage = () => {
    return (
        <NavbarLayout
            navbarConfig={HOME_NAV_CONFIG}
            mainSx={{py: 6}}
            containerProps={{maxWidth: "lg"}}
        >
            <Typography variant="h5" sx={{mb: 5, fontWeight: 500}}>
                Trang mô phỏng các component của hệ thống
            </Typography>
            <TestSnackbar/>
            <br/>
            <TestBackdrop/>
            <br/>
            <TestDoubleClick/>
        </NavbarLayout>
    );
};

const TestSnackbar = () => {
    const {showSuccess, showError, showWarning, showInfo} = useAppSnackbar();
    return (
        <Box sx={{mb: 4}}>
            <Typography variant="h6" sx={{mb: 2}}>
                Mô phỏng Toast Notistack
            </Typography>

            <Box sx={{display: "flex", gap: 2}}>
                <Button variant="contained" onClick={() => showSuccess("Toast đã mở")}>
                    Success snackbar
                </Button>

                <Button variant="contained" onClick={() => showError("Toast đã mở")}>
                    Error snackbar
                </Button>

                <Button variant="contained" onClick={() => showWarning("Toast đã mở")}>
                    Warning snackbar
                </Button>

                <Button variant="contained" onClick={() => showInfo("Toast đã mở")}>
                    Info snackbar
                </Button>
            </Box>
        </Box>
    );
};

const TestBackdrop = () => {
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {showSuccess} = useAppSnackbar();

    const handleClick = () => {
        showSuccess("Backdrop đang mở");

        setTimeout(() => {
            showLoadingBackdrop();
            setTimeout(() => hideLoadingBackdrop(), 2000);
        }, 1000);
    };

    return (
        <Box sx={{mb: 5}}>
            <Typography variant="h6" sx={{mb: 2}}>
                Mô phỏng Loading Backdrop
            </Typography>

            <Button variant="contained" onClick={handleClick}>
                Mở Loading Backdrop
            </Button>
        </Box>
    );
};

const TestDoubleClick = () => {
    const {showInfo, showSuccess} = useAppSnackbar();
    const [standardCount, setStandardCount] = useState(0);
    const [stateOnlyCount, setStateOnlyCount] = useState(0);
    const [preventedCount, setPreventedCount] = useState(0);
    const [stateLoading, setStateLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const isSubmitting = useRef(false);

    const handleStandardClick = async () => {
        setStandardCount((prev) => prev + 1);
        showInfo("API Standard bắt đầu gọi");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        showSuccess("API Standard hoàn thành");
    };

    const handleStateOnlyClick = async () => {
        setStateLoading(true);
        setStateOnlyCount((prev) => prev + 1);
        showInfo("API State Only bắt đầu gọi");
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            showSuccess("API State Only hoàn thành");
        } finally {
            setStateLoading(false);
        }
    };

    const handlePreventedClick = async () => {
        if (isSubmitting.current) return;
        isSubmitting.current = true;
        setLoading(true);
        setPreventedCount((prev) => prev + 1);
        showInfo("API Chống Double-Click bắt đầu gọi");

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            showSuccess("API Chống Double-Click hoàn thành");
        } finally {
            setLoading(false);
            isSubmitting.current = false;
        }
    };

    return (
        <Box sx={{mb: 5}}>
            <Typography variant="h6" sx={{mb: 2}}>
                Mô phỏng Chống Double-Click
            </Typography>

            <Box sx={{display: "flex", gap: 3}}>
                <Box>
                    <Button variant="contained" onClick={handleStandardClick} sx={{mb: 1}}>
                        Nút thường (Bấm liên tục)
                    </Button>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Số lần gọi API thực tế: {standardCount}
                    </Typography>
                </Box>

                <Box>
                    <Button
                        variant="contained"
                        disabled={stateLoading}
                        onClick={handleStateOnlyClick}
                        sx={{mb: 1}}
                    >
                        Nút chỉ disable state (Vẫn dính double click)
                    </Button>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Số lần gọi API thực tế: {stateOnlyCount}
                    </Typography>
                </Box>

                <Box>
                    <Button
                        variant="contained"
                        disabled={loading}
                        onClick={handlePreventedClick}
                        sx={{mb: 1}}
                    >
                        Nút chống Double-Click (useRef + disabled)
                    </Button>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Số lần gọi API thực tế: {preventedCount}
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};
