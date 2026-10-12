import {Box, Button, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography} from "@mui/material";
import {CheckCircleOutlined, ChevronRight, PendingOutlined, RadioButtonUnchecked} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";

export const ContestProblemList = ({problems, onProblemClick, isUpcoming = false}) => {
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
            <TableContainer>
                <Table sx={{minWidth: 650}}>
                    <TableHead>
                        <TableRow sx={{backgroundColor: "action.hover"}}>
                            <TableCell sx={{fontWeight: 700, width: 80, textAlign: "center"}}>MÃ</TableCell>
                            <TableCell sx={{fontWeight: 700}}>TÊN BÀI THI</TableCell>
                            <TableCell sx={{fontWeight: 700, width: 120}}>ĐỘ KHÓ</TableCell>
                            <TableCell sx={{fontWeight: 700, width: 120, textAlign: "center"}}>ĐIỂM</TableCell>
                            <TableCell sx={{fontWeight: 700, width: 150, textAlign: "center"}}>TỶ LỆ GIẢI</TableCell>
                            <TableCell sx={{fontWeight: 700, width: 140, textAlign: "center"}}>TRẠNG THÁI</TableCell>
                            <TableCell sx={{fontWeight: 700, width: 120, textAlign: "right"}}>THAO TÁC</TableCell>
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
                                            {p.title}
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
                                            {p.solvedCount}/{p.submissionCount}
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "center"}}>
                                        <Box sx={{display: "inline-flex", alignItems: "center", gap: 0.5}}>
                                            {isUpcoming ? (
                                                <RadioButtonUnchecked sx={{fontSize: 18, color: "text.disabled"}} />
                                            ) : isAccepted ? (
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
                                                    color: isUpcoming ? "text.secondary" : (isAccepted ? "success.main" : (isAttempted ? "warning.main" : "text.secondary"))
                                                }}
                                            >
                                                {isUpcoming ? "CHƯA MỞ" : (isAccepted ? "ĐÃ ĐẠT" : (isAttempted ? "CHƯA ĐẠT" : "CHƯA LÀM"))}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "right"}}>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            disabled={isUpcoming}
                                            endIcon={!isUpcoming ? <ChevronRight /> : undefined}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onProblemClick(p);
                                            }}
                                            sx={{borderRadius: 1, textTransform: "none", fontSize: "0.75rem", py: 0.5}}
                                        >
                                            {isUpcoming ? "Khóa đề" : "Vào làm"}
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};
