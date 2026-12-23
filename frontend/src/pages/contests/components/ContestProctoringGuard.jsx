import {ContestTimedAlert} from "./ContestTimedAlert.jsx";

export const ContestProctoringGuard = ({
    enabled = false,
    tabSwitchCount = 0,
    sx
}) => {
    if (!enabled) return null;

    return (
        <ContestTimedAlert triggerKey={tabSwitchCount} severity="warning" sx={sx}>
            Cảnh báo: Đã ghi nhận {tabSwitchCount} lần rời khỏi màn hình làm bài. Vui lòng giữ nguyên cửa sổ thi.
        </ContestTimedAlert>
    );
};