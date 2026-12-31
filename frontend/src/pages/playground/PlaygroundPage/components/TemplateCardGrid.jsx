import {Box, ButtonBase, Grid, Paper, Typography} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {ArrowForward} from "@mui/icons-material";
import {DatasetIcon} from "../../DatasetIcon.jsx";
import {resolveDatasetColor} from "../../datasetVisuals.js";

export const TemplateCardGrid = ({templates = [], disabled, onSelect}) => {
    const theme = useTheme();

    if (!templates.length) {
        return (
            <Paper
                variant="outlined"
                sx={{
                    p: 3,
                    borderRadius: 1.5,
                    textAlign: "center",
                    color: "text.secondary",
                    backgroundColor: "background.paper",
                    backgroundImage: "none"
                }}
            >
                <Typography variant="body2">
                    Chưa có dữ liệu khởi đầu nào được kích hoạt.
                </Typography>
            </Paper>
        );
    }

    return (
        <Grid container spacing={2}>
            {templates.map((template) => {
                const accent = resolveDatasetColor(theme, template.colorKey);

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
                                    <DatasetIcon iconKey={template.iconKey} sx={{fontSize: 22}} />
                                </Box>
                                <ArrowForward sx={{fontSize: 18, color: "text.secondary"}} />
                            </Box>

                            <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                                {template.name}
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.6}}>
                                {template.description || "Khởi tạo môi trường thực thi SQL với dữ liệu mẫu này."}
                            </Typography>
                        </ButtonBase>
                    </Grid>
                );
            })}
        </Grid>
    );
};
