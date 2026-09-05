import {Box, Card, Grid, Typography} from "@mui/material";

export const StepCardItem = ({step, label, desc, active = false, onClick, sx = {}, ...props}) => {
    return (
        <Card
            elevation={0}
            onClick={onClick}
            sx={{
                p: 2,
                height: "100%",
                boxSizing: "border-box",
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: active ? "primary.main" : "divider",
                backgroundColor: "background.paper",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                cursor: onClick ? "pointer" : "default",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                "&:hover": onClick ? {borderColor: active ? "primary.main" : "text.secondary"} : {},
                ...sx
            }}
            {...props}
        >
            <Box
                sx={{
                    width: 32,
                    height: 32,
                    minWidth: 32,
                    minHeight: 32,
                    flexShrink: 0,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                    backgroundColor: active ? "primary.main" : "action.hover",
                    color: active ? "primary.contrastText" : "text.secondary"
                }}
            >
                {step}
            </Box>
            <Box sx={{minWidth: 0, flex: 1}}>
                <Typography
                    variant="body2"
                    sx={{
                        fontWeight: 600,
                        color: "text.primary",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                    }}
                >
                    {label}
                </Typography>
                <Typography
                    variant="caption"
                    title={desc}
                    sx={{
                        color: "text.secondary",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        lineHeight: 1.3,
                        mt: 0.25
                    }}
                >
                    {desc}
                </Typography>
            </Box>
        </Card>
    );
};

export const StepCardGroup = ({
    steps = [],
    activeStep,
    onStepClick,
    spacing = 2,
    sx = {},
    ...props
}) => {
    if (!steps || steps.length === 0) return null;

    return (
        <Grid container spacing={spacing} sx={{mb: 3, alignItems: "stretch", ...sx}} {...props}>
            {steps.map((item, idx) => {
                const isStepActive = activeStep !== undefined ? activeStep === item.step : item.active;

                return (
                    <Grid size={{xs: 12, sm: 6, md: 3}} key={item.step ?? idx} sx={{display: "flex"}}>
                        <StepCardItem
                            step={item.step ?? idx + 1}
                            label={item.label}
                            desc={item.desc}
                            active={isStepActive}
                            onClick={onStepClick ? () => onStepClick(item.step ?? idx + 1) : undefined}
                            sx={{width: "100%"}}
                        />
                    </Grid>
                );
            })}
        </Grid>
    );
};
