import {Box, Button, InputAdornment, TextField} from "@mui/material";
import {AcUnit, SearchOutlined, ShareOutlined} from "@mui/icons-material";
import {useSnackbar} from "notistack";
import {CONTEST_VISIBILITY} from "@constants/contestConstants.js";

export const ContestLeaderboardToolbar = ({contest, search, freeze, canManage, isEnded}) => {
    const {enqueueSnackbar} = useSnackbar();
    const canShare = contest?.visibility !== CONTEST_VISIBILITY.PRIVATE;

    const handleShare = async () => {
        const target = contest?.slug || contest?.id;
        const shareUrl = target
            ? `${window.location.origin}/contests/${target}/leaderboard`
            : `${window.location.origin}${window.location.pathname}/leaderboard`;
        try {
            await navigator.clipboard.writeText(shareUrl);
            enqueueSnackbar("Đã sao chép liên kết bảng xếp hạng!", {variant: "success"});
        } catch {
            enqueueSnackbar("Không thể sao chép liên kết.", {variant: "error"});
        }
    };

    return (
        <Box sx={{p: 2, borderBottom: "1px solid", borderColor: "divider", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
            <TextField
                size="small"
                placeholder="Tìm kiếm thí sinh theo tên..."
                value={search.value}
                onChange={(e) => search.onChange(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                            </InputAdornment>
                        )
                    }
                }}
                sx={{maxWidth: 360, width: "100%"}}
            />

            <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                {canShare && (
                    <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        startIcon={<ShareOutlined sx={{fontSize: 16}} />}
                        onClick={handleShare}
                        sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                    >
                        Chia sẻ BXH
                    </Button>
                )}
                {canManage && freeze.isActive && (
                    <>
                        <Button
                            variant={!freeze.showUnfrozen ? "contained" : "outlined"}
                            color="info"
                            size="small"
                            onClick={() => freeze.onChangeUnfrozen?.(false)}
                            sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                        >
                            Bảng đóng băng
                        </Button>
                        <Button
                            variant={freeze.showUnfrozen ? "contained" : "outlined"}
                            color="primary"
                            size="small"
                            onClick={() => freeze.onChangeUnfrozen?.(true)}
                            sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                        >
                            Bảng thực tế
                        </Button>
                    </>
                )}
                {canManage && !isEnded && freeze.onToggle && (
                    <Button
                        variant={freeze.isActive ? "contained" : "outlined"}
                        color={freeze.isActive ? "warning" : "info"}
                        size="small"
                        disabled={freeze.isToggling}
                        startIcon={<AcUnit sx={{fontSize: 16}} />}
                        onClick={() => freeze.onToggle(!freeze.isActive)}
                        sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                    >
                        {freeze.isActive ? "Mở đóng băng" : "Đóng băng BXH"}
                    </Button>
                )}
            </Box>
        </Box>
    );
};
