import {Box, Button, Card, Divider, Typography} from "@mui/material";
import {AccessTimeOutlined, ArrowBack} from "@mui/icons-material";
import {ContestArenaProblemPicker} from "./ContestArenaProblemPicker.jsx";

export const ContestArenaHeader = ({
    contest,
    problemList = [],
    problemLabel = "",
    onSwitchProblem,
    formattedTime = "00:00:00",
    onBack
}) => {
    return (
        <Card
            elevation={0}
            sx={{
                px: 2,
                py: 1.25,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.5,
                flexShrink: 0
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 1.5, minWidth: 0}}>
                <Button
                    variant="outlined"
                    color="inherit"
                    size="small"
                    startIcon={<ArrowBack sx={{fontSize: 18}} />}
                    onClick={onBack}
                    sx={{
                        textTransform: "none",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        height: 36,
                        px: 1.5,
                        borderRadius: 1.5,
                        borderColor: "divider",
                        flexShrink: 0,
                        display: "inline-flex",
                        alignItems: "center"
                    }}
                >
                    Kỳ thi
                </Button>
                <Divider orientation="vertical" flexItem sx={{height: 20, alignSelf: "center", my: 0}} />
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 800,
                        fontSize: "1.05rem",
                        lineHeight: 1,
                        display: "flex",
                        alignItems: "center"
                    }}
                    noWrap
                >
                    {contest?.title || "Kỳ thi trực tuyến"}
                </Typography>
            </Box>

            <ContestArenaProblemPicker
                problemList={problemList}
                currentLabel={problemLabel}
                onSelect={onSwitchProblem}
            />

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 1.5,
                    py: 0.5,
                    bgcolor: "action.hover",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "divider",
                    flexShrink: 0
                }}
            >
                <AccessTimeOutlined sx={{fontSize: 18, color: "primary.main"}} />
                <Typography variant="body2" sx={{fontWeight: 800, fontFamily: "monospace", letterSpacing: 0.5}}>
                    {formattedTime}
                </Typography>
            </Box>
        </Card>
    );
};
