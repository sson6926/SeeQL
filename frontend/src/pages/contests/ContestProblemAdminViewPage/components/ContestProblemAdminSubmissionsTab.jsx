import {Box, Button, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography} from "@mui/material";
import {CodeOutlined, SearchOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";

export const ContestProblemAdminSubmissionsTab = ({
    submissions = [],
    searchTerm = "",
    onSearchChange,
    onViewCode
}) => {
    return (
        <Box sx={{p: {xs: 2, md: 3}}}>
            <Box sx={{mb: 2.5, maxWidth: 360}}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder="Tìm theo tên thí sinh..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                </InputAdornment>
                            )
                        }
                    }}
                />
            </Box>

            {submissions.length === 0 ? (
                <Box sx={{py: 6, textAlign: "center"}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có lượt nộp nào cho bài thi này.
                    </Typography>
                </Box>
            ) : (
                <TableContainer sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5}}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{bgcolor: "action.hover"}}>
                                <TableCell sx={{fontWeight: 700}}>THÍ SINH</TableCell>
                                <TableCell sx={{fontWeight: 700}}>TRẠNG THÁI</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "center"}}>ĐIỂM</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "center"}}>TESTCASE</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "center"}}>THỜI GIAN</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "center"}}>THỜI ĐIỂM NỘP</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "right"}}>THAO TÁC</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {submissions.map((sub) => {
                                const vProps = getVerdictTagProps(sub.verdict, sub.status);
                                return (
                                    <TableRow key={sub.id} hover>
                                        <TableCell>
                                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                                {sub.name || sub.username || "Thí sinh"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <TagBadge color={vProps.color} size="small">
                                                {vProps.label}
                                            </TagBadge>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                                                {sub.score ?? "-"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                {sub.passedCount !== undefined && sub.totalCount !== undefined
                                                    ? `${sub.passedCount}/${sub.totalCount}`
                                                    : "-"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "-"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                {formatDateTime(sub.submittedAt)}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "right"}}>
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
                                                    py: 0.25,
                                                    px: 1
                                                }}
                                            >
                                                Xem code
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};
