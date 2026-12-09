import {Button, CircularProgress, TableCell, TableRow, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {formatClassificationMetric, formatCount, formatMetric, formatPercent, getTopKMetric} from "@utils/ai/recHelpers.js";
import {AI_REC_CLASSIFICATION_METRICS, AI_REC_TOP_K_METRICS} from "@constants/aiConstants.js";

export const RecModelVersionRow = ({model, isActivating, isBusy, onActivate}) => {
    const {version, created_at: createdAt, is_active: isActive, real_samples: realSamples, synthetic_samples: syntheticSamples, metrics, note} = model;

    return (
        <TableRow sx={isActive ? {backgroundColor: "action.selected"} : undefined}>
            <TableCell>
                <Typography variant="body2" sx={{fontWeight: 700, fontFamily: "monospace"}}>{version}</Typography>
                {note && <Typography variant="caption" sx={{color: "warning.main", display: "block", whiteSpace: "normal", maxWidth: 220}}>{note}</Typography>}
            </TableCell>
            <TableCell>{formatDateTime(createdAt)}</TableCell>
            <TableCell align="right">{formatCount(realSamples)}</TableCell>
            <TableCell align="right">{formatCount(syntheticSamples)}</TableCell>
            <TableCell align="right">{formatMetric(metrics?.train?.auc)}</TableCell>
            {AI_REC_CLASSIFICATION_METRICS.map(({key, format}) => (
                <TableCell key={key} align="right">{formatClassificationMetric(metrics?.test?.[key], format)}</TableCell>
            ))}
            {AI_REC_TOP_K_METRICS.map(({key}) => (
                <TableCell key={key} align="right">{formatPercent(getTopKMetric(metrics, key))}</TableCell>
            ))}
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
                            sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
                        >
                            Kích hoạt
                        </Button>
                    )}
            </TableCell>
        </TableRow>
    );
};