import {Box, Button, Card, Divider, Stack, Typography} from "@mui/material";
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
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{minWidth: 0}}>
                <Button
                    variant="text"
                    color="inherit"
                    startIcon={<ArrowBack sx={{fontSize: 18}} />}
                    onClick={onBack}
                    sx={{textTransform: "none", fontWeight: 700, fontSize: "0.85rem", flexShrink: 0}}
                >
                    Kỳ thi
                </Button>
                <Divider orientation="vertical" flexItem sx={{height: 20, my: "auto"}} />
                <Typography variant="subtitle1" sx={{fontWeight: 800}} noWrap>
                    {contest?.title || "Kỳ thi trực tuyến"}
                </Typography>
            </Stack>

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
