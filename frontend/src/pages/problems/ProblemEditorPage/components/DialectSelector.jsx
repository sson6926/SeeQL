import {useEffect} from "react";
import {Box, Button, Typography} from "@mui/material";
import {getDialectLabel} from "@constants/problemConstants.js";

export const DialectSelector = ({
    dialects = [],
    currentDialect,
    onSelect,
    minWidth = 76,
    hideLabelOnMobile = false,
    sx = {}
}) => {
    useEffect(() => {
        if (dialects.length <= 1) return undefined;
        const handleKeyDown = (e) => {
            if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (e.key.toLowerCase() === "q") {
                e.preventDefault();
                const idx = dialects.indexOf(currentDialect);
                const safeIdx = idx === -1 ? 0 : idx;
                onSelect?.(dialects[(safeIdx + 1) % dialects.length]);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentDialect, dialects, onSelect]);

    return (
        <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0.75, ...sx}}>
            <Typography
                variant="caption"
                sx={{
                    fontWeight: 600,
                    color: "text.secondary",
                    ...(hideLabelOnMobile ? {display: {xs: "none", sm: "inline"}} : {})
                }}
            >
                Phương ngữ:
            </Typography>
            {dialects.map((d) => {
                const isSelected = d === currentDialect;
                return (
                    <Button
                        key={d}
                        size="small"
                        variant={isSelected ? "contained" : "outlined"}
                        color={isSelected ? "primary" : "inherit"}
                        onClick={() => onSelect?.(d)}
                        sx={{
                            fontWeight: 600,
                            borderRadius: 1,
                            textTransform: "none",
                            minWidth,
                            py: 0.25,
                            boxShadow: "none",
                            ...(!isSelected ? {borderColor: "divider", color: "text.primary"} : {})
                        }}
                    >
                        {getDialectLabel(d)}
                    </Button>
                );
            })}
        </Box>
    );
};
