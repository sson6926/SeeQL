import {Box, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";

const getCellTone = (cell) => {
    if (cell.firstSolve) return "success.dark";
    if (cell.accepted) return "success.main";
    return "error.main";
};

const getCellTooltip = (cell) => {
    if (cell.accepted) {
        const wrong = cell.wrongAttempts > 0 ? `, sai ${cell.wrongAttempts} lần trước đó` : "";
        const first = cell.firstSolve ? ". Người giải đầu tiên" : "";
        return `Đúng ở phút ${cell.acceptedMinute}${wrong}${first}`;
    }
    return `Sai ${cell.wrongAttempts} lần`;
};

const cellBoxSx = {
    mx: "auto",
    width: 56,
    height: 44,
    borderRadius: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
};

export const ContestIcpcProblemCell = ({cell}) => {
    if (!cell || (!cell.accepted && cell.wrongAttempts === 0)) {
        return <Box sx={{...cellBoxSx, backgroundColor: "action.hover"}} />;
    }
    const tone = getCellTone(cell);

    return (
        <Tooltip title={getCellTooltip(cell)} arrow>
            <Box
                sx={{
                    ...cellBoxSx,
                    color: cell.firstSolve ? "success.contrastText" : tone,
                    backgroundColor: (theme) => cell.firstSolve
                        ? theme.palette.success.dark
                        : alpha(cell.accepted ? theme.palette.success.main : theme.palette.error.main, 0.12)
                }}
            >
                <Typography variant="body2" sx={{fontWeight: 800, lineHeight: 1.2}}>
                    {cell.accepted ? cell.acceptedMinute : `${cell.wrongAttempts} lần`}
                </Typography>
                {cell.accepted && cell.wrongAttempts > 0 && (
                    <Typography variant="caption" sx={{display: "block", lineHeight: 1.2, opacity: 0.85}}>
                        +{cell.wrongAttempts}
                    </Typography>
                )}
            </Box>
        </Tooltip>
    );
};
