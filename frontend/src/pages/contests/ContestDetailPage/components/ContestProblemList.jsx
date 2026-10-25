import {Box, Button, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography} from "@mui/material";
import {Add, CheckCircleOutlined, ChevronRight, DeleteOutlined, PendingOutlined, RadioButtonUnchecked, VisibilityOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";

export const ContestProblemList = ({
    problems = [],
    onProblemClick,
    canManage = false,
    onAddProblemClick,
    onDeleteProblem
}) => {
    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                overflow: "hidden"
            }}
        >
            {canManage && (
                <Box
                    sx={{
                        p: 2,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1.5
                    }}
                >
                    <Box>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Bài thi trong kỳ thi ({problems.length})
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Quản lý danh sách câu hỏi và phân bổ điểm số cho từng bài thi.
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        size="small"
                        startIcon={<Add />}
                        onClick={onAddProblemClick}
                        sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 700, boxShadow: "none"}}
                    >
                        Cấu hình bài thi
                    </Button>
                </Box>
            )}

            {problems.length === 0 ? (
                <Box sx={{p: 6, textAlign: "center"}}>
                    <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                        Chưa có bài thi nào trong kỳ thi
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                        {canManage
                            ? "Vui lòng chọn bài tập từ ngân hàng đề để thêm vào kỳ thi."
                            : "Ban tổ chức đang chuẩn bị đề thi, vui lòng quay lại sau."}
                    </Typography>
                    {canManage && (
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<Add />}
                            onClick={onAddProblemClick}
                            sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 700, boxShadow: "none"}}
                        >
                            Cấu hình bài thi ngay
                        </Button>
                    )}
                </Box>
            ) : (
                <TableContainer>
                    <Table sx={{minWidth: 650}}>
                        <TableHead>
                            <TableRow sx={{backgroundColor: "action.hover"}}>
                                <TableCell sx={{fontWeight: 700, width: 70, textAlign: "center"}}>MÃ</TableCell>
                                <TableCell sx={{fontWeight: 700}}>{canManage ? "TÊN BÀI THI" : "BÀI THI"}</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 110}}>ĐỘ KHÓ</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 90, textAlign: "center"}}>ĐIỂM</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 100, textAlign: "center"}}>TỶ LỆ GIẢI</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 130, textAlign: "center"}}>TRẠNG THÁI</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 170, textAlign: "right"}}>THAO TÁC</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                        {problems.map((p) => {
                            const diffProps = getDifficultyTagProps(p.difficulty);
                            const isAccepted = p.userStatus === "ACCEPTED";
                            const isAttempted = p.userStatus === "ATTEMPTED";

                            return (
                                <TableRow
                                    key={p.code}
                                    hover
                                    sx={{
                                        cursor: "pointer",
                                        "&:last-child td, &:last-child th": {border: 0}
                                    }}
                                    onClick={() => onProblemClick(p)}
                                >
                                    <TableCell sx={{textAlign: "center"}}>
                                        <Typography variant="subtitle2" sx={{fontWeight: 800, color: "text.primary"}}>
                                            {p.code}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                            {canManage ? p.title : `Bài ${p.code || p.label}`}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <TagBadge color={diffProps.color} size="small">
                                            {diffProps.label}
                                        </TagBadge>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "center"}}>
                                        <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                                            {p.score}
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "center"}}>
                                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                                            {p.solvedCount !== undefined && p.submissionCount !== undefined && p.submissionCount > 0 ? `${p.solvedCount}/${p.submissionCount}` : "-"}
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "center"}}>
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
                                                {isAccepted ? "ĐÃ ĐẠT" : (isAttempted ? "CHƯA ĐẠT" : "CHƯA LÀM")}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "right", whiteSpace: "nowrap"}}>
                                        <Box sx={{display: "inline-flex", alignItems: "center", gap: 1, justifyContent: "flex-end"}}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={canManage ? <VisibilityOutlined sx={{fontSize: 16}} /> : undefined}
                                                endIcon={!canManage ? <ChevronRight sx={{fontSize: 16}} /> : undefined}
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
                                                {canManage ? "Xem bài" : "Vào làm"}
                                            </Button>

                                            {canManage && onDeleteProblem && (
                                                <Button
                                                    variant="text"
                                                    color="error"
                                                    size="small"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onDeleteProblem(p);
                                                    }}
                                                    sx={{minWidth: 32, p: 0.5, borderRadius: 1}}
                                                    title="Gỡ bài tập khỏi kỳ thi"
                                                >
                                                    <DeleteOutlined sx={{fontSize: 18}} />
                                                </Button>
                                            )}
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                        </TableBody>
                    </Table>
                </TableContainer>
        )}
    </Card>
);
};
