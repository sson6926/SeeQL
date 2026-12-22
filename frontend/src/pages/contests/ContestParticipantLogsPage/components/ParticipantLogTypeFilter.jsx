import {useMemo} from "react";
import {MenuItem, TextField} from "@mui/material";
import {CONTEST_EVENT_LOG_TYPE_LABELS, CONTEST_EVENT_TYPES} from "@constants/contestConstants.js";

const ALL_TYPES = "ALL";
const TYPE_ORDER = Object.values(CONTEST_EVENT_TYPES);

const getTypeOrder = (type) => {
    const index = TYPE_ORDER.indexOf(type);
    return index === -1 ? TYPE_ORDER.length : index;
};

export const ParticipantLogTypeFilter = ({logs = [], activeType, onTypeChange}) => {
    const typeCounts = useMemo(() => {
        const counts = logs.reduce((acc, log) => ({...acc, [log.type]: (acc[log.type] || 0) + 1}), {});
        return Object.entries(counts).sort(([a], [b]) => getTypeOrder(a) - getTypeOrder(b));
    }, [logs]);

    return (
        <TextField
            select
            size="small"
            label="Loại vi phạm"
            value={activeType || ALL_TYPES}
            onChange={(event) => onTypeChange(event.target.value === ALL_TYPES ? null : event.target.value)}
            sx={{width: {xs: "100%", sm: 340}}}
        >
            <MenuItem value={ALL_TYPES}>Tất cả ({logs.length})</MenuItem>
            {typeCounts.map(([type, count]) => (
                <MenuItem key={type} value={type}>
                    {CONTEST_EVENT_LOG_TYPE_LABELS[type] || type} ({count})
                </MenuItem>
            ))}
        </TextField>
    );
};