import {Box, Card, Grid, Typography} from "@mui/material";
import {CheckCircleOutlined, WarningAmberOutlined} from "@mui/icons-material";
import {CONTEST_MODE} from "@constants/contestConstants.js";
import {CONTEST_GENERAL_RULES, CONTEST_SCORING_RULES} from "@constants/contestRulesConstants.js";

const RuleSection = ({icon, title, items}) => (
    <Box sx={{p: 2.5, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%", display: "flex", flexDirection: "column", gap: 2}}>
        <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5}}>
            {icon}
            <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                {title}
            </Typography>
        </Box>
        {items.map((item) => (
            <Typography key={item.label} variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>{item.label}: </Box>
                {item.content}
            </Typography>
        ))}
    </Box>
);

export const ContestRules = ({contest = {}}) => {
    const isIoiMode = contest?.mode === CONTEST_MODE.IOI || contest?.scoringType === "FINAL_EXAM";
    const scoringRules = isIoiMode ? CONTEST_SCORING_RULES.IOI : CONTEST_SCORING_RULES.ICPC;

    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2.5, sm: 3},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}
        >
            <Typography variant="h6" sx={{fontWeight: 800, mb: 1}}>
                Thể lệ kỳ thi và quy định tính điểm
            </Typography>
            <Typography variant="body2" sx={{color: "text.secondary", mb: 3, lineHeight: 1.7}}>
                Vui lòng đọc kỹ các quy định dưới đây trước và trong suốt quá trình làm bài thi.
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 6}}>
                    <RuleSection
                        icon={<CheckCircleOutlined sx={{color: "success.main", fontSize: 20}} />}
                        title={scoringRules.title}
                        items={scoringRules.items}
                    />
                </Grid>
                <Grid size={{xs: 12, md: 6}}>
                    <RuleSection
                        icon={<WarningAmberOutlined sx={{color: "warning.main", fontSize: 20}} />}
                        title={CONTEST_GENERAL_RULES.title}
                        items={CONTEST_GENERAL_RULES.items}
                    />
                </Grid>
            </Grid>
        </Card>
    );
};