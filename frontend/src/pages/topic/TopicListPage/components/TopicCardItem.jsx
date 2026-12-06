import {Box, Button, Card, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AssignmentOutlined, CategoryOutlined} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {TopicProgressCell} from "./TopicProgressCell.jsx";

export const TopicCardItem = ({topic, progress, showProgress, onViewProblems}) => {
    return (
        <Card
            elevation={0}
            sx={{
                p: 2,
                height: "100%",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
            }}
        >
            <Box>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, mb: 1.5}}>
                    <CategoryOutlined sx={{color: "primary.main", fontSize: 24}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                        {topic.name}
                    </Typography>
                </Box>
                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                    Ngày tạo: {formatDateTime(topic.createdAt)}
                </Typography>
                {showProgress && (
                    <Box sx={{mt: 1.5}}>
                        <TopicProgressCell progress={progress} />
                    </Box>
                )}
            </Box>

            <Box sx={{mt: 2, pt: 1.5, borderTop: "1px solid", borderColor: "divider", display: "flex", justifyContent: "flex-end"}}>
                <Button
                    size="small"
                    startIcon={<AssignmentOutlined sx={{fontSize: 16}} />}
                    onClick={() => onViewProblems?.(topic)}
                    sx={(theme) => ({
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        py: 0.5,
                        px: 1.5,
                        color: theme.palette.mode === "dark" ? theme.palette.primary.light : theme.palette.primary.main,
                        backgroundColor: theme.palette.mode === "dark"
                            ? alpha(theme.palette.primary.main, 0.16)
                            : alpha(theme.palette.primary.main, 0.1),
                        border: "1px solid",
                        borderColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.3 : 0.2),
                        "&:hover": {
                            backgroundColor: theme.palette.mode === "dark"
                                ? alpha(theme.palette.primary.main, 0.24)
                                : alpha(theme.palette.primary.main, 0.16),
                            borderColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.45 : 0.35)
                        }
                    })}
                >
                    Xem bài tập
                </Button>
            </Box>
        </Card>
    );
};