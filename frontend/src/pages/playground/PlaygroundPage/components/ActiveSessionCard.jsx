import {Box, Button, Chip, Stack, Tooltip, Typography} from "@mui/material";
import {ArrowForward, DeleteOutlined, StorageOutlined} from "@mui/icons-material";
import {PLAYGROUND_SESSION_STATUS} from "@constants/playgroundConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {AnimatedDatabaseIcon} from "@ui/icon/AnimatedDatabaseIcon.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {formatTime} from "@utils/date/dateHelpers.js";

export const ActiveSessionCard = ({
    session,
    engineLabel,
    isBusy,
    onOpen,
    onRequestDelete
}) => {
    const statusMeta = PLAYGROUND_SESSION_STATUS[session.status] || PLAYGROUND_SESSION_STATUS.PROVISIONING;
    const expiryText = session.expiresAt
        ? `Hết hạn lúc ${formatTime(session.expiresAt)}`
        : session.status === "FAILED"
            ? (session.failureMessage || "Khởi tạo thất bại")
            : "Đang khởi tạo…";

    return (
        <DashboardCard
            icon={<StorageOutlined sx={{color: "primary.main", fontSize: 20}} />}
            title="Phiên đang hoạt động"
            sx={{mb: 3}}
        >
            <Stack
                direction={{xs: "column", sm: "row"}}
                spacing={2}
                sx={{alignItems: {xs: "flex-start", sm: "center"}, justifyContent: "space-between"}}
            >
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Stack direction="row" spacing={1.25} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 1}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}} noWrap>
                            {session.name}
                        </Typography>
                        <Chip
                            size="small"
                            variant="outlined"
                            icon={<DatabaseEngineIcon engine={session.engine} label={engineLabel} size={15} sx={{ml: 0.75}} />}
                            label={engineLabel}
                        />
                        <StatusBadge size="small" status={statusMeta.badgeStatus}>
                            {statusMeta.label}
                        </StatusBadge>
                    </Stack>
                    <Stack direction="row" spacing={0.75} sx={{alignItems: "center", mt: 0.75}}>
                        {session.status === "PROVISIONING" && (
                            <AnimatedDatabaseIcon size={16} sx={{color: "warning.main"}} />
                        )}
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            {expiryText}
                        </Typography>
                    </Stack>
                </Box>

                <Stack direction="row" spacing={1} sx={{flexShrink: 0, flexWrap: "wrap"}}>
                    <Button
                        variant="contained"
                        size="small"
                        endIcon={<ArrowForward sx={{fontSize: 16}} />}
                        disabled={isBusy}
                        onClick={onOpen}
                    >
                        Mở phiên
                    </Button>
                    <Tooltip title="Dừng phiên khi học xong để giữ lại thời gian sử dụng trong tháng">
                        <span>
                            <Button
                                variant="outlined"
                                color="error"
                                size="small"
                                startIcon={<DeleteOutlined sx={{fontSize: 16}} />}
                                disabled={isBusy || session.status === "PROVISIONING"}
                                onClick={onRequestDelete}
                            >
                                Xóa phiên
                            </Button>
                        </span>
                    </Tooltip>
                </Stack>
            </Stack>
        </DashboardCard>
    );
};
