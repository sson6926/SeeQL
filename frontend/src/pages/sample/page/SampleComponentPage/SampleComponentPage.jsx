import {Alert, AlertTitle, Box, Button, Grid, Typography} from "@mui/material";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {Fragment, useRef, useState} from "react";
import {PaletteColorSection} from "./components/PaletteColorSection.jsx";

export const SampleComponentPage = () => {
    return (
        <Fragment>
            <Typography variant="h5" sx={{mb: 4, fontWeight: 700}}>
                Trang mô phỏng các component của hệ thống
            </Typography>

            <PaletteColorSection />

            <TestAlerts/>
            <br/>
            <TestSnackbar/>
            <br/>
            <TestBackdrop/>
            <br/>
            <TestDoubleClick/>
        </Fragment>
    );
};

const TestAlerts = () => {
    return (
        <Box sx={{mb: 4}}>
            <Typography variant="h6" sx={{mb: 2, fontWeight: 700}}>
                Mô phỏng thông báo
            </Typography>

            <Grid container spacing={2}>
                <Grid size={{xs: 12, md: 6}}>
                    <Alert severity="info">
                        <AlertTitle sx={{fontWeight: 700}}>Thông tin</AlertTitle>
                        Đây là thông báo hướng dẫn hoặc ghi chú quan trọng dành cho người dùng.
                    </Alert>
                </Grid>

                <Grid size={{xs: 12, md: 6}}>
                    <Alert severity="success">
                        <AlertTitle sx={{fontWeight: 700}}>Thành công</AlertTitle>
                        Thao tác thực thi thành công hoàn toàn hoặc mẹo làm bài hiệu quả.
                    </Alert>
                </Grid>

                <Grid size={{xs: 12, md: 6}}>
                    <Alert severity="warning">
                        <AlertTitle sx={{fontWeight: 700}}>Cảnh báo</AlertTitle>
                        Cần chú ý kiểm tra lại dữ liệu đầu vào hoặc thời gian làm bài còn lại.
                    </Alert>
                </Grid>

                <Grid size={{xs: 12, md: 6}}>
                    <Alert severity="error">
                        <AlertTitle sx={{fontWeight: 700}}>Lỗi</AlertTitle>
                        Đã có lỗi xảy ra trong quá trình thực thi truy vấn cơ sở dữ liệu.
                    </Alert>
                </Grid>
            </Grid>
        </Box>
    );
};

const TestSnackbar = () => {
    const {showSuccess, showError, showWarning, showInfo} = useAppSnackbar();
    return (
        <Box sx={{mb: 4}}>
            <Typography variant="h6" sx={{mb: 2, fontWeight: 700}}>
                Mô phỏng thông báo nổi
            </Typography>

            <Box sx={{display: "flex", flexWrap: "wrap", gap: 2}}>
                <Button variant="contained" color="success" onClick={() => showSuccess("Thao tác thành công!")}>
                    Thông báo thành công
                </Button>

                <Button variant="contained" color="error" onClick={() => showError("Đã xảy ra lỗi!")}>
                    Thông báo lỗi
                </Button>

                <Button variant="contained" color="warning" onClick={() => showWarning("Cảnh báo người dùng!")}>
                    Thông báo cảnh báo
                </Button>

                <Button variant="contained" color="info" onClick={() => showInfo("Thông tin hệ thống!")}>
                    Thông báo thông tin
                </Button>
            </Box>
        </Box>
    );
};

const TestBackdrop = () => {
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {showSuccess} = useAppSnackbar();

    const handleClick = () => {
        showSuccess("Lớp phủ đang mở");

        setTimeout(() => {
            showLoadingBackdrop();
            setTimeout(() => hideLoadingBackdrop(), 2000);
        }, 1000);
    };

    return (
        <Box sx={{mb: 4}}>
            <Typography variant="h6" sx={{mb: 2, fontWeight: 700}}>
                Mô phỏng lớp phủ tải trang
            </Typography>

            <Button variant="contained" onClick={handleClick}>
                Bật lớp phủ tải trang (2 giây)
            </Button>
        </Box>
    );
};

const TestDoubleClick = () => {
    const [noProtectCount, setNoProtectCount] = useState(0);
    const [stateOnlyCount, setStateOnlyCount] = useState(0);
    const [preventedCount, setPreventedCount] = useState(0);

    const [stateLoading, setStateLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const isSubmittingRef = useRef(false);

    const handleNoProtectClick = () => {
        setNoProtectCount((prev) => prev + 1);
    };

    const handleStateOnlyClick = () => {
        setStateLoading(true);
        setTimeout(() => {
            setStateOnlyCount((prev) => prev + 1);
            setStateLoading(false);
        }, 500);
    };

    const handlePreventedClick = () => {
        if (isSubmittingRef.current) return;
        isSubmittingRef.current = true;
        setLoading(true);
        setTimeout(() => {
            setPreventedCount((prev) => prev + 1);
            isSubmittingRef.current = false;
            setLoading(false);
        }, 500);
    };

    return (
        <Box>
            <Typography variant="h6" sx={{mb: 2, fontWeight: 700}}>
                Thử nghiệm chống nhấp đúp
            </Typography>

            <Box sx={{display: "flex", flexDirection: "column", gap: 2, maxWidth: 500}}>
                <Box>
                    <Button
                        variant="contained"
                        onClick={handleNoProtectClick}
                        sx={{mb: 1}}
                    >
                        Nút không bảo vệ khi nhấp nhanh
                    </Button>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Số lần gọi API thực tế: {noProtectCount}
                    </Typography>
                </Box>

                <Box>
                    <Button
                        variant="contained"
                        disabled={stateLoading}
                        onClick={handleStateOnlyClick}
                        sx={{mb: 1}}
                    >
                        Nút chỉ dùng trạng thái vô hiệu hóa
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
                        Nút chống nhấp đúp toàn diện
                    </Button>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Số lần gọi API thực tế: {preventedCount}
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};
