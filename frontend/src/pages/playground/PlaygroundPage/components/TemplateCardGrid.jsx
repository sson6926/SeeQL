import {Box, ButtonBase, Grid, Typography} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {
    ArrowForward,
    BusinessOutlined,
    SchoolOutlined,
    ShoppingBagOutlined,
    StorageOutlined
} from "@mui/icons-material";
import {PLAYGROUND_TEMPLATES} from "@constants/playgroundConstants.js";

const TEMPLATE_ICONS = {
    shop: ShoppingBagOutlined,
    school: SchoolOutlined,
    office: BusinessOutlined,
    empty: StorageOutlined
};

const resolveTemplateColor = (theme, colorKey) => {
    if (colorKey === "primary") return theme.palette.primary.main;
    if (colorKey === "secondary") return theme.palette.info.main;
    if (colorKey === "success") return theme.palette.success.main;
    return theme.palette.text.secondary;
};

export const TemplateCardGrid = ({disabled, onSelect}) => {
    const theme = useTheme();

    return (
        <Grid container spacing={2}>
            {PLAYGROUND_TEMPLATES.map((template) => {
                const Icon = TEMPLATE_ICONS[template.iconKey] || StorageOutlined;
                const accent = resolveTemplateColor(theme, template.colorKey);

                return (
                    <Grid key={template.key} size={{xs: 12, sm: 6, lg: 3}}>
                        <ButtonBase
                            disabled={disabled}
                            onClick={() => onSelect(template.key)}
                            sx={{
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                justifyContent: "flex-start",
                                textAlign: "left",
                                p: 2.5,
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "background.paper",
                                transition: "border-color 0.16s ease, transform 0.16s ease, background-color 0.16s ease",
                                "&:hover:not(:disabled)": {
                                    borderColor: "primary.main",
                                    transform: "translateY(-2px)"
                                },
                                "&.Mui-disabled": {
                                    opacity: 0.65
                                }
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    mb: 2
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 42,
                                        height: 42,
                                        borderRadius: 1.5,
                                        display: "grid",
                                        placeItems: "center",
                                        color: accent,
                                        backgroundColor: alpha(accent, 0.12)
                                    }}
                                >
                                    <Icon sx={{fontSize: 22}} />
                                </Box>
                                <ArrowForward sx={{fontSize: 18, color: "text.secondary"}} />
                            </Box>

                            <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                                {template.name}
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.6}}>
                                {template.description}
                            </Typography>
                        </ButtonBase>
                    </Grid>
                );
            })}
        </Grid>
    );
};
