import {Box, InputAdornment, TextField, Typography} from "@mui/material";

export const FormInput = ({
    label,
    required = false,
    description,
    descriptionPosition = "top",
    fullWidth = true,
    size = "small",
    borderRadius = 1.5,
    helperText,
    error,
    startIcon,
    endIcon,
    variant = "standard",
    sx,
    slotProps,
    ...props
}) => {
    if (variant === "standard") {
        return (
            <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
                {description && descriptionPosition === "top" && (
                    <Typography
                        variant="caption"
                        sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mb: 0.5}}
                    >
                        {description}
                    </Typography>
                )}

                <TextField
                    variant="standard"
                    fullWidth={fullWidth}
                    size={size}
                    label={label}
                    required={required}
                    error={error}
                    helperText={helperText}
                    slotProps={{
                        ...slotProps,
                        input: {
                            ...(startIcon ? {startAdornment: <InputAdornment position="start">{startIcon}</InputAdornment>} : {}),
                            ...(endIcon ? {endAdornment: <InputAdornment position="end">{endIcon}</InputAdornment>} : {}),
                            ...(slotProps?.input || {})
                        },
                        formHelperText: {
                            sx: {mx: 0, mt: 0.5, fontSize: "0.75rem", ...(slotProps?.formHelperText?.sx || {})}
                        }
                    }}
                    {...props}
                />

                {description && descriptionPosition === "bottom" && (
                    <Typography
                        variant="caption"
                        sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mt: 0.5}}
                    >
                        {description}
                    </Typography>
                )}
            </Box>
        );
    }

    return (
        <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
            {label && (
                <Typography variant="body2" sx={{fontWeight: 600, mb: 0.25, color: "text.primary"}}>
                    {label}
                    {required && <Box component="span" sx={{color: "error.main", ml: 0.5}}>*</Box>}
                </Typography>
            )}

            {description && descriptionPosition === "top" && (
                <Typography
                    variant="caption"
                    sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mb: 0.75}}
                >
                    {description}
                </Typography>
            )}

            <TextField
                fullWidth={fullWidth}
                size={size}
                variant="outlined"
                error={error}
                helperText={helperText}
                slotProps={{
                    ...slotProps,
                    input: {
                        sx: {borderRadius},
                        ...(startIcon ? {startAdornment: <InputAdornment position="start">{startIcon}</InputAdornment>} : {}),
                        ...(endIcon ? {endAdornment: <InputAdornment position="end">{endIcon}</InputAdornment>} : {}),
                        ...(slotProps?.input || {})
                    },
                    formHelperText: {
                        sx: {mx: 0, mt: 0.5, fontSize: "0.75rem", ...(slotProps?.formHelperText?.sx || {})}
                    }
                }}
                {...props}
            />

            {description && descriptionPosition === "bottom" && (
                <Typography
                    variant="caption"
                    sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mt: 0.5}}
                >
                    {description}
                </Typography>
            )}
        </Box>
    );
};
