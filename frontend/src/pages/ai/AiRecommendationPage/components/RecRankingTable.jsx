import {Box, Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material";
import {formatRate} from "@utils/ai/recHelpers.js";
import {AI_REC_RANKING_METHODS} from "@constants/aiConstants.js";

export const RecRankingTable = ({ranking}) => {
    const {k, cases, methods} = ranking;

    return (
        <Box>
            <Typography variant="subtitle2" sx={{fontWeight: 700}}>So sánh với cách gợi ý đơn giản</Typography>
            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1}}>
                Mỗi cách chọn {k} bài cho học viên tại một thời điểm, rồi đối chiếu với bài học viên thật sự AC trong 7 ngày sau đó ({cases} lượt đánh giá).
            </Typography>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Cách gợi ý</TableCell>
                        <TableCell align="right">Precision@{k}</TableCell>
                        <TableCell align="right">Hit rate@{k}</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {AI_REC_RANKING_METHODS.filter(({key}) => methods[key]).map(({key, label}) => (
                        <TableRow key={key} sx={key === "model" ? {"& td": {fontWeight: 700}} : undefined}>
                            <TableCell>{label}</TableCell>
                            <TableCell align="right">{formatRate(methods[key].precision)}</TableCell>
                            <TableCell align="right">{formatRate(methods[key].hit_rate)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
};