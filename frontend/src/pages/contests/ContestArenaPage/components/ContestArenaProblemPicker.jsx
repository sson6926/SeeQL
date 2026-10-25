import {Box, FormControl, MenuItem, Select, Typography} from "@mui/material";
import {ChevronLeft, ChevronRight} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

export const ContestArenaProblemPicker = ({
    problemList = [],
    currentLabel = "",
    onSelect
}) => {
    const currentIndex = problemList.findIndex(
        (p) => String(p.label || p.code || "").toUpperCase() === String(currentLabel || "").toUpperCase()
    );

    const handlePrev = () => {
        if (currentIndex > 0) {
            const prev = problemList[currentIndex - 1];
            onSelect?.(prev.label || prev.code);
        }
    };

    const handleNext = () => {
        if (currentIndex < problemList.length - 1) {
            const next = problemList[currentIndex + 1];
            onSelect?.(next.label || next.code);
        }
    };

    const isManyProblems = problemList.length > 6;

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap"}}>
            {!isManyProblems && (
                <Box sx={{display: {xs: "none", md: "flex"}, alignItems: "center", gap: 0.5}}>
                    {problemList.map((p, idx) => {
                        const label = String(p.label || p.code || String.fromCharCode(65 + idx)).toUpperCase();
                        const isCurrent = label === String(currentLabel).toUpperCase();
                        return (
                            <TooltipButton
                                key={label}
                                title={`Bài ${label} (${p.point ?? p.score ?? 100} điểm)`}
                                variant={isCurrent ? "contained" : "outlined"}
                                size="small"
                                onClick={() => onSelect?.(label)}
                                sx={{
                                    minWidth: 36,
                                    height: 32,
                                    px: 1,
                                    py: 0,
                                    borderRadius: 1,
                                    fontWeight: 800,
                                    fontSize: "0.8125rem",
                                    boxShadow: "none"
                                }}
                            >
                                {label}
                            </TooltipButton>
                        );
                    })}
                </Box>
            )}

            <Box sx={{display: {xs: "flex", md: isManyProblems ? "flex" : "none"}, alignItems: "center", gap: 0.5}}>
                <TooltipButton
                    title="Bài trước"
                    size="small"
                    disabled={currentIndex <= 0}
                    onClick={handlePrev}
                    sx={{
                        width: 32,
                        height: 32,
                        minWidth: 32,
                        p: 0,
                        borderRadius: 1,
                        border: "1px solid",
                        borderColor: "divider",
                        color: "text.secondary",
                        "&:hover": {color: "text.primary"}
                    }}
                >
                    <ChevronLeft sx={{fontSize: 20}} />
                </TooltipButton>

                <FormControl size="small">
                    <Select
                        value={String(currentLabel || "").toUpperCase()}
                        onChange={(e) => onSelect?.(e.target.value)}
                        sx={{
                            height: 32,
                            fontSize: "0.8125rem",
                            fontWeight: 700,
                            borderRadius: 1,
                            minWidth: 140,
                            "& .MuiSelect-select": {
                                py: 0.5,
                                display: "flex",
                                alignItems: "center"
                            }
                        }}
                        slotProps={{
                            paper: {
                                sx: {
                                    maxHeight: 280,
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    boxShadow: "none"
                                }
                            }
                        }}
                    >
                        {problemList.map((p, idx) => {
                            const label = String(p.label || p.code || String.fromCharCode(65 + idx)).toUpperCase();
                            const score = p.point ?? p.score ?? 100;
                            return (
                                <MenuItem
                                    key={label}
                                    value={label}
                                    sx={{fontSize: "0.8125rem", fontWeight: 600}}
                                >
                                    <Typography variant="body2" sx={{fontWeight: 700}}>
                                        Bài {label}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary", ml: 1}}>
                                        ({score} điểm)
                                    </Typography>
                                </MenuItem>
                            );
                        })}
                    </Select>
                </FormControl>

                <TooltipButton
                    title="Bài tiếp theo"
                    size="small"
                    disabled={currentIndex < 0 || currentIndex >= problemList.length - 1}
                    onClick={handleNext}
                    sx={{
                        width: 32,
                        height: 32,
                        minWidth: 32,
                        p: 0,
                        borderRadius: 1,
                        border: "1px solid",
                        borderColor: "divider",
                        color: "text.secondary",
                        "&:hover": {color: "text.primary"}
                    }}
                >
                    <ChevronRight sx={{fontSize: 20}} />
                </TooltipButton>
            </Box>
        </Box>
    );
};
