export const resolveDatasetColor = (theme, colorKey) => {
    if (colorKey === "primary") return theme.palette.primary.main;
    if (colorKey === "secondary") return theme.palette.info.main;
    if (colorKey === "success") return theme.palette.success.main;
    if (colorKey === "warning") return theme.palette.warning.main;
    if (colorKey === "error") return theme.palette.error.main;
    return theme.palette.text.secondary;
};
