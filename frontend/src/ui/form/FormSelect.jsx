import {Box, MenuItem, TextField, Typography} from "@mui/material";

export const FormSelect = ({
    label,
    required = false,
    options = [],
    fullWidth = true,
    size = "small",
    borderRadius = 1.5,
    sx = {},
    ...props
}) => {
    return (
        <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
            {label && (
                <Typography variant="body2" sx={{fontWeight: 600, mb: 0.5, color: "text.primary"}}>
                    {label}
                    {required && <Box component="span" sx={{color: "error.main", ml: 0.5}}>*</Box>}
                </Typography>
            )}

            <TextField
                select
                fullWidth={fullWidth}
                size={size}
                variant="outlined"
                slotProps={{input: {sx: {borderRadius}}}}
                {...props}
            >
                {options.map((opt) => {
                    const value = typeof opt === "object" ? opt.value : opt;
                    const text = typeof opt === "object" ? opt.label : opt;
                    const disabled = typeof opt === "object" ? opt.disabled : false;

                    return (
                        <MenuItem key={value} value={value} disabled={disabled}>
                            {text}
                        </MenuItem>
                    );
                })}
            </TextField>
        </Box>
    );
};
