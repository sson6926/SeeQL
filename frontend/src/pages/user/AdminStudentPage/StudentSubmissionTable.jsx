import {Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow} from "@mui/material";
import {getDialectLabel} from "@constants/problemConstants.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";

export const StudentSubmissionTable = ({submissions, onSelect, emptyMessage = "Học viên chưa có lượt nộp bài."}) => {
    if (!submissions.length) return <CardEmptyState message={emptyMessage} />;

    return (
        <TableContainer tabIndex={0} role="region" aria-label="Bảng lượt nộp">
            <Table size="small" sx={{minWidth: 560}}>
                <TableHead>
                    <TableRow>
                        <TableCell>Bài tập</TableCell>
                        <TableCell>Nguồn</TableCell>
                        <TableCell>Kết quả</TableCell>
                        <TableCell>Hệ SQL</TableCell>
                        <TableCell>Thời gian nộp</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {submissions.map((submission) => {
                        const {color, label} = getVerdictTagProps(submission.verdict, submission.status);
                        return (
                            <TableRow key={submission.id} hover>
                                <TableCell component="th" scope="row">
                                    <Button onClick={() => onSelect(submission)} size="small"
                                        sx={{p: 0, textTransform: "none", textAlign: "left", justifyContent: "flex-start"}}>
                                        {submission.problemTitle || `Bài #${submission.problemId}`}
                                    </Button>
                                </TableCell>
                                <TableCell sx={{whiteSpace: "nowrap"}}>
                                    {submission.contestProblemId ? "Kỳ thi" : "Luyện tập"}
                                </TableCell>
                                <TableCell><TagBadge color={color} size="small">{label}</TagBadge></TableCell>
                                <TableCell>{getDialectLabel(submission.dialect)}</TableCell>
                                <TableCell sx={{whiteSpace: "nowrap"}}>{formatDateTime(submission.submittedAt)}</TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
