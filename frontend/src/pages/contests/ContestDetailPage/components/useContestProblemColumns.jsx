import {useMemo} from "react";
import {Box, Button, IconButton, Typography} from "@mui/material";
import {
    BlockOutlined,
    CheckCircleOutlined,
    ChevronRight,
    MoreVert,
    PendingOutlined,
    RadioButtonUnchecked
} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";

export const useContestProblemColumns = ({
    canSeeOriginalTitle,
    isStudent,
    isDisqualified,
    isUpcoming = false,
    isEnded = false,
    canManage,
    onProblemClick,
    onOpenMenu
}) => {
    return useMemo(() => {
        const cols = [];

        if (canSeeOriginalTitle) {
            cols.push({
                id: "code",
                label: "Mã",
                align: "center",
                sortable: false,
                minWidth: 70,
                render: (p) => (
                    <Typography variant="subtitle2" sx={{fontWeight: 800, color: "text.primary"}}>
                        {p.code}
                    </Typography>
                )
            });
        }

        cols.push({
            id: "title",
            label: canSeeOriginalTitle ? "Tên bài thi" : "Bài thi",
            sortable: false,
            render: (p) => (
                <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                    {canSeeOriginalTitle ? p.title : `Bài ${p.code || p.label}`}
                </Typography>
            )
        });

        if (!isStudent) {
            cols.push({
                id: "difficulty",
                label: "Độ khó",
                sortable: false,
                minWidth: 140,
                render: (p) => {
                    const diffProps = getDifficultyTagProps(p.difficulty);
                    return (
                        <TagBadge color={diffProps.color} size="small">
                            {diffProps.label}
                        </TagBadge>
                    );
                }
            });
        }

        cols.push({
            id: "score",
            label: "Điểm",
            align: "center",
            sortable: false,
            minWidth: 90,
            render: (p) => (
                <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                    {p.score}
                </Typography>
            )
        });

        cols.push({
            id: "rate",
            label: "Tỷ lệ giải",
            align: "center",
            sortable: false,
            minWidth: 110,
            render: (p) => (
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {p.solvedCount !== undefined && p.submissionCount !== undefined && p.submissionCount > 0 ? `${p.solvedCount}/${p.submissionCount}` : "—"}
                </Typography>
            )
        });

        if (isStudent) {
            cols.push({
                id: "status",
                label: "Trạng thái",
                align: "center",
                sortable: false,
                minWidth: 130,
                render: (p) => {
                    const isAccepted = p.userStatus === "ACCEPTED";
                    const isAttempted = p.userStatus === "ATTEMPTED";
                    return (
                        <Box sx={{display: "inline-flex", alignItems: "center", gap: 0.5}}>
                            {isAccepted ? (
                                <CheckCircleOutlined sx={{fontSize: 18, color: "success.main"}} />
                            ) : isAttempted ? (
                                <PendingOutlined sx={{fontSize: 18, color: "warning.main"}} />
                            ) : (
                                <RadioButtonUnchecked sx={{fontSize: 18, color: "text.disabled"}} />
                            )}
                            <Typography
                                variant="caption"
                                sx={{
                                    fontWeight: 600,
                                    color: isAccepted ? "success.main" : (isAttempted ? "warning.main" : "text.secondary")
                                }}
                            >
                                {isAccepted ? "Đã đạt" : (isAttempted ? "Chưa đạt" : "Chưa làm")}
                            </Typography>
                        </Box>
                    );
                }
            });
        }

        cols.push({
            id: "action",
            label: "Thao tác",
            align: "right",
            sortable: false,
            minWidth: canManage ? 90 : 140,
            render: (p) => {
                if (isStudent) {
                    if (isDisqualified) {
                        return (
                            <Button
                                variant="outlined"
                                size="small"
                                color="error"
                                disabled
                                startIcon={<BlockOutlined sx={{fontSize: 16}} />}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontSize: "0.8125rem",
                                    fontWeight: 600,
                                    py: 0.5,
                                    px: 1.25,
                                    whiteSpace: "nowrap",
                                    "&.Mui-disabled": {borderColor: "error.main", color: "error.main"}
                                }}
                            >
                                Mất quyền thi
                            </Button>
                        );
                    }
                    if (isUpcoming) {
                        return (
                            <Button
                                variant="outlined"
                                size="small"
                                disabled
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontSize: "0.8125rem",
                                    fontWeight: 600,
                                    py: 0.5,
                                    px: 1.25,
                                    whiteSpace: "nowrap"
                                }}
                            >
                                Chưa mở đề
                            </Button>
                        );
                    }
                    return (
                        <Button
                            variant="outlined"
                            size="small"
                            endIcon={<ChevronRight sx={{fontSize: 16}} />}
                            onClick={(e) => {
                                e.stopPropagation();
                                onProblemClick(p);
                            }}
                            sx={{
                                borderRadius: 1,
                                textTransform: "none",
                                fontSize: "0.8125rem",
                                fontWeight: 600,
                                py: 0.5,
                                px: 1.25,
                                whiteSpace: "nowrap"
                            }}
                        >
                            {isEnded ? "Xem đề" : "Vào làm"}
                        </Button>
                    );
                }
                return (
                    <IconButton
                        size="small"
                        onClick={(e) => onOpenMenu(e, p)}
                        sx={{color: "text.secondary"}}
                    >
                        <MoreVert sx={{fontSize: 18}} />
                    </IconButton>
                );
            }
        });

        return cols;
    }, [canManage, canSeeOriginalTitle, isDisqualified, isEnded, isStudent, isUpcoming, onOpenMenu, onProblemClick]);
};
