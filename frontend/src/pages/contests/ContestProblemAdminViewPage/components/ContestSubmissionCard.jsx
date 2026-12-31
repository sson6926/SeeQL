import {Avatar, Box, Button, Card, Typography} from "@mui/material";
import {CodeOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";

export const ContestSubmissionCard = ({sub, onViewCode, canViewSourceCode = true}) => {
    const vProps = getVerdictTagProps(sub.verdict, sub.status);

    return (
        <Card
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 2
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 1.5, minWidth: 160}}>
                <Avatar
                    src={sub.userAvatarUrl || sub.avatarUrl || undefined}
                    alt={sub.name || sub.username || "Thí sinh"}
                    sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}
                >
                    {sub.name ? sub.name.charAt(0).toUpperCase() : "U"}
                </Avatar>
                <Box>
                    <Typography variant="body2" sx={{fontWeight: 700}}>
                        {sub.name || sub.username || "Thí sinh"}
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {formatDateTime(sub.submittedAt)}
                    </Typography>
                </Box>
            </Box>

            <Box sx={{display: "flex", alignItems: "center"}}>
                <TagBadge color={vProps.color} size="small">
                    {vProps.label}
                </TagBadge>
            </Box>

            <Box sx={{display: "flex", alignItems: "center", gap: 3}}>
                <Box sx={{textAlign: "center", minWidth: 48}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Điểm</Typography>
                    <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                        {sub.score ?? "—"}
                    </Typography>
                </Box>
                <Box sx={{textAlign: "center", minWidth: 70}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Bộ kiểm thử</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600}}>
                        {sub.passedCount !== undefined && sub.totalCount !== undefined
                            ? `${sub.passedCount}/${sub.totalCount}`
                            : "—"}
                    </Typography>
                </Box>
                <Box sx={{textAlign: "center", minWidth: 70}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600}}>
                        {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "—"}
                    </Typography>
                </Box>
            </Box>

            {canViewSourceCode && (
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<CodeOutlined sx={{fontSize: 16}} />}
                    onClick={() => onViewCode(sub.id)}
                    sx={{
                        borderRadius: 1,
                        textTransform: "none",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        py: 0.5,
                        px: 1.5,
                        whiteSpace: "nowrap"
                    }}
                >
                    Xem mã nguồn
                </Button>
            )}
        </Card>
    );
};
