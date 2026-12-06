import {Alert} from "@mui/material";

export const ContestProctoringGuard = ({
    enabled = false,
    tabSwitchCount = 0
}) => {
    if (!enabled || tabSwitchCount <= 0) return null;

    return (
        <Alert severity="warning" sx={{borderRadius: 1.5}}>
            Cảnh báo: Đã ghi nhận {tabSwitchCount} lần rời khỏi màn hình làm bài. Vui lòng giữ nguyên cửa sổ thi.
        </Alert>
    );
};
