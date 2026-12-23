import {Button, CircularProgress, TableCell, TableRow, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {
    formatClassificationMetric,
    formatCount,
    formatInterval,
    formatMetric,
    formatPercent,
    formatPointDiff,
    getActiveDiff,
    getDiffColor,
    getPopularityDiff,
    getTopKMetric
} from "@utils/ai/recHelpers.js";
import {AI_REC_CLASSIFICATION_METRICS, AI_REC_TOP_K, AI_REC_VERSION_VIEW} from "@constants/aiConstants.js";

const renderTwoLine = (main, sub, color = "text.primary") => (
    <>
        <Typography variant="body2" sx={{fontWeight: 700, color}}>{main}</Typography>
        {sub && <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>{sub}</Typography>}
    </>
);

const renderRankingCells = (metrics) => {
    const popularity = getPopularityDiff(metrics);
    const activeDiff = getActiveDiff(metrics);

    return (
        <>
            <TableCell align="right">
                {renderTwoLine(formatPercent(getTopKMetric(metrics, "precision")), `Hit rate@${AI_REC_TOP_K} ${formatPercent(getTopKMetric(metrics, "hit_rate"))}`)}
            </TableCell>
            <TableCell align="right">{renderTwoLine(formatPercent(metrics?.ranking?.methods?.popularity?.precision))}</TableCell>
            <TableCell align="right">
                {renderTwoLine(formatPointDiff(popularity.diff), formatInterval(popularity.ci), getDiffColor(popularity.diff, popularity.ci))}
            </TableCell>
            <TableCell align="right">{renderTwoLine(formatPointDiff(activeDiff), null, getDiffColor(activeDiff, null))}</TableCell>
        </>
    );
};

const renderClassificationCells = (metrics) => (
    <>
        <TableCell align="right">{renderTwoLine(formatMetric(metrics?.test?.auc), `train ${formatMetric(metrics?.train?.auc)}`)}</TableCell>
        {AI_REC_CLASSIFICATION_METRICS.filter(({key}) => key !== "auc").map(({key, format}) => (
            <TableCell key={key} align="right">{renderTwoLine(formatClassificationMetric(metrics?.test?.[key], format))}</TableCell>
        ))}
    </>
);

export const RecModelVersionRow = ({model, view, isActivating, isBusy, onActivate}) => {
    const {version, created_at: createdAt, is_active: isActive, real_samples: realSamples, synthetic_samples: syntheticSamples, metrics, note} = model;

    return (
        <TableRow sx={isActive ? {backgroundColor: "action.selected"} : undefined}>
            <TableCell>
                <Typography variant="body2" sx={{fontWeight: 700, fontFamily: "monospace"}}>{version}</Typography>
                <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>{formatDateTime(createdAt)}</Typography>
                {note && <Typography variant="caption" sx={{color: "warning.main", display: "block"}}>{note}</Typography>}
            </TableCell>
            <TableCell align="right">
                {renderTwoLine(formatCount(realSamples), syntheticSamples ? `+${formatCount(syntheticSamples)} giả lập` : null)}
            </TableCell>
            {view === AI_REC_VERSION_VIEW.RANKING ? renderRankingCells(metrics) : renderClassificationCells(metrics)}
            <TableCell align="center">
                {isActive
                    ? <TagBadge color="success" size="small">Đang dùng</TagBadge>
                    : (
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={isActivating ? <CircularProgress size={14} /> : null}
                            onClick={onActivate}
                            disabled={isBusy}
                            sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, whiteSpace: "nowrap"}}
                        >
                            Kích hoạt
                        </Button>
                    )}
            </TableCell>
        </TableRow>
    );
};
