import {Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography} from "@mui/material";
import {FullscreenOutlined} from "@mui/icons-material";

export const ContestProctoringGuard = ({
    enabled = false,
    isFullscreen = false,
    tabSwitchCount = 0,
    onEnterFullscreen,
    onExitExam
}) => {
    if (!enabled) return null;

    return (
        <>
            {tabSwitchCount > 0 && (
                <Alert severity="warning" sx={{borderRadius: 1.5}}>
                    Cảnh báo: Đã ghi nhận {tabSwitchCount} lần rời khỏi màn hình làm bài. Vui lòng giữ nguyên cửa sổ thi.
                </Alert>
            )}

            <Dialog
                open={!isFullscreen}
                disableEscapeKeyDown
                maxWidth="xs"
                fullWidth
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 2,
                            p: 1,
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            border: "1px solid",
                            borderColor: "divider"
                        }
                    }
                }}
            >
                <DialogTitle sx={{display: "flex", alignItems: "center", gap: 1, fontWeight: 700}}>
                    <FullscreenOutlined color="primary" />
                    Chế độ thi toàn màn hình
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Kỳ thi đang diễn ra. Vui lòng bật chế độ toàn màn hình để tiếp tục làm bài.
                    </Typography>
                    {tabSwitchCount > 0 && (
                        <Alert severity="warning" sx={{mt: 2, borderRadius: 1.5}}>
                            Đã ghi nhận {tabSwitchCount} lần rời khỏi màn hình làm bài.
                        </Alert>
                    )}
                </DialogContent>
                <DialogActions sx={{px: 3, pb: 2, gap: 1}}>
                    <Button variant="outlined" color="inherit" onClick={onExitExam} sx={{textTransform: "none", borderRadius: 1.5}}>
                        Thoát phòng thi
                    </Button>
                    <Button variant="contained" onClick={onEnterFullscreen} sx={{textTransform: "none", fontWeight: 700, borderRadius: 1.5}}>
                        Vào toàn màn hình
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};
