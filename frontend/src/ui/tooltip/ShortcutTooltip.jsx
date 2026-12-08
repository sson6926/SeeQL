import {Fragment} from "react";
import {Box, Tooltip, Typography} from "@mui/material";
import {KeyboardOutlined} from "@mui/icons-material";

const KeyCap = ({label}) => (
    <Box
        component="kbd"
        sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            px: 0.65,
            py: 0.1,
            minWidth: 20,
            borderRadius: 0.75,
            fontSize: "0.6875rem",
            fontWeight: 700,
            fontFamily: "inherit",
            lineHeight: 1.4,
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 1px 0 rgba(0, 0, 0, 0.35)",
            color: "inherit",
            whiteSpace: "nowrap"
        }}
    >
        {label}
    </Box>
);

export const ShortcutTooltip = ({
    title = "Phím tắt",
    items = [],
    triggerSx = {},
    children
}) => {
    const tooltipContent = (
        <Box sx={{display: "flex", flexDirection: "column", gap: 0.6, py: 0.25}}>
            <Typography variant="caption" sx={{fontWeight: 700}}>
                {title}
            </Typography>
            {items.map((item, idx) => (
                <Box key={idx} sx={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5}}>
                    <Box sx={{display: "inline-flex", alignItems: "center", gap: 0.4, flexShrink: 0}}>
                        {item.keys.map((token, tIdx) => (
                            <Fragment key={tIdx}>
                                {token === "+" || token === "/" ? (
                                    <Typography variant="caption" sx={{opacity: 0.75, fontSize: "0.6875rem"}}>
                                        {token}
                                    </Typography>
                                ) : (
                                    <KeyCap label={token} />
                                )}
                            </Fragment>
                        ))}
                    </Box>
                    <Typography variant="caption" sx={{textAlign: "right"}}>
                        {item.label}
                    </Typography>
                </Box>
            ))}
        </Box>
    );

    return (
        <Tooltip
            arrow
            slotProps={{
                tooltip: {
                    sx: {
                        maxWidth: 380,
                        px: 1.5,
                        py: 1
                    }
                }
            }}
            title={tooltipContent}
        >
            {children || (
                <Box sx={{display: "inline-flex", alignItems: "center", gap: 0.5, color: "text.secondary", cursor: "help", ...triggerSx}}>
                    <KeyboardOutlined sx={{fontSize: 16}} />
                    <Typography variant="caption" sx={{fontWeight: 600}}>
                        Phím tắt
                    </Typography>
                </Box>
            )}
        </Tooltip>
    );
};
