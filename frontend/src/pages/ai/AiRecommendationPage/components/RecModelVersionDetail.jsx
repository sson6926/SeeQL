import {Box, Typography} from "@mui/material";
import {formatCount, formatRate} from "@utils/ai/recHelpers.js";
import {RecRankingTable} from "./RecRankingTable.jsx";

export const RecModelVersionDetail = ({metrics}) => (
    <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
        {metrics?.test && (
            <Typography variant="caption" sx={{color: "text.secondary"}}>
                Tập kiểm tra: {formatCount(metrics.test.samples)} mẫu, {formatRate(metrics.test.positive_rate)} nhãn nên gợi ý, ngưỡng phân loại 0.5.
            </Typography>
        )}
        {metrics?.ranking && <RecRankingTable ranking={metrics.ranking} />}
    </Box>
);
