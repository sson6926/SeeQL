import {Avatar, Box, Button, Card, Typography} from "@mui/material";
import {CheckCircleOutlined, PolicyOutlined, RemoveCircleOutlineOutlined} from "@mui/icons-material";
import {ContestParticipantStatusChip} from "@pages/contests/ContestDetailPage/components/ContestParticipantStatusChip.jsx";

const actionButtonSx = {borderRadius: 1.5, textTransform: "none", fontWeight: 700, boxShadow: "none", whiteSpace: "nowrap", flexShrink: 0};

export const ParticipantLogsHeader = ({participant, isDisqualified, isPending, onDisqualify, onRestore}) => (
    <Card
        elevation={0}
        sx={{
            p: {xs: 2, md: 2.5},
            borderRadius: 1.5,
            border: "1px solid",
            borderColor: "divider",
            backgroundColor: "background.paper",
            display: "flex",
            alignItems: {xs: "flex-start", sm: "center"},
            justifyContent: "space-between",
            flexDirection: {xs: "column", sm: "row"},
            gap: 2
        }}
    >
        <Box sx={{display: "flex", alignItems: "center", gap: 1.75, minWidth: 0}}>
            <Avatar
                src={participant.avatarUrl || undefined}
                alt={participant.name || "Thí sinh"}
                sx={{width: 48, height: 48, fontSize: 20, bgcolor: "divider", color: "text.primary"}}
            >
                {participant.name ? participant.name.charAt(0).toUpperCase() : "U"}
            </Avatar>
            <Box sx={{minWidth: 0}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary", mb: 0.25}}>
                    <PolicyOutlined sx={{fontSize: 16, color: "warning.main"}} />
                    <Typography variant="caption" sx={{fontWeight: 600}}>Nhật ký giám sát</Typography>
                </Box>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                    <Typography variant="h5" sx={{fontWeight: 800, lineHeight: 1.2, wordBreak: "break-word"}}>
                        {participant.name || "Thí sinh ẩn danh"}
                    </Typography>
                    <ContestParticipantStatusChip status={participant.status} />
                </Box>
                {participant.email && (
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5, wordBreak: "break-word"}}>
                        {participant.email}
                    </Typography>
                )}
            </Box>
        </Box>

        {isDisqualified ? (
            <Button variant="contained" color="success" disabled={isPending} startIcon={<CheckCircleOutlined />} onClick={onRestore} sx={actionButtonSx}>
                Khôi phục quyền thi
            </Button>
        ) : (
            <Button variant="contained" color="error" disabled={isPending} startIcon={<RemoveCircleOutlineOutlined />} onClick={onDisqualify} sx={actionButtonSx}>
                Hủy quyền thi
            </Button>
        )}
    </Card>
);