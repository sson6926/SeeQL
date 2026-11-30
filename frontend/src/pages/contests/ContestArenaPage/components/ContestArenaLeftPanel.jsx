import {useState} from "react";
import {Box, Card, Chip, Tab, Tabs, Typography} from "@mui/material";
import {DescriptionOutlined, HistoryOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {ContestArenaSubmissionsTab} from "./ContestArenaSubmissionsTab.jsx";

export const ContestArenaLeftPanel = ({
    problem,
    problemLabel = "",
    diffProps,
    points = 100,
    submissions = [],
    sx = {}
}) => {
    const [tab, setTab] = useState(0);

    const historyTabLabel = submissions.length > 0
        ? `Lịch sử nộp (${submissions.length})`
        : "Lịch sử nộp";

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                height: {xs: "auto", lg: "100%"},
                maxHeight: {xs: 500, lg: "none"},
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                minHeight: 0,
                ...sx
            }}
        >
            <Box sx={{px: 2, pt: 1.5, pb: 1, borderBottom: "1px solid", borderColor: "divider"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1}}>
                    <Typography variant="h6" sx={{fontWeight: 800, lineHeight: 1.2}}>
                        Bài {String(problemLabel).toUpperCase()}
                    </Typography>
                    {diffProps && (
                        <TagBadge color={diffProps.color} size="small">
                            {diffProps.label}
                        </TagBadge>
                    )}
                    <Chip
                        label={`${points} điểm`}
                        size="small"
                        variant="outlined"
                        sx={{fontWeight: 700, borderRadius: 1, borderColor: "primary.main", color: "primary.main"}}
                    />
                </Box>

                <Tabs
                    value={tab}
                    onChange={(_e, val) => setTab(val)}
                    sx={{
                        minHeight: 40,
                        "& .MuiTab-root": {
                            minHeight: 40,
                            py: 0.5,
                            textTransform: "none",
                            fontWeight: 700,
                            fontSize: "0.8125rem"
                        }
                    }}
                >
                    <Tab icon={<DescriptionOutlined sx={{fontSize: 16}} />} iconPosition="start" label="Đề bài" />
                    <Tab icon={<HistoryOutlined sx={{fontSize: 16}} />} iconPosition="start" label={historyTabLabel} />
                </Tabs>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column"}}>
                {tab === 0 && (
                    <Box sx={{p: 2.5, flex: 1}}>
                        <MarkdownPreview
                            content={problem?.content || problem?.description || "Không có nội dung mô tả đề bài."}
                            sx={{
                                p: 0,
                                minHeight: "auto",
                                maxHeight: "none",
                                overflowY: "visible",
                                "& > *:first-of-type": {mt: 0}
                            }}
                        />
                    </Box>
                )}

                {tab === 1 && (
                    <Box sx={{p: 2.5, flex: 1}}>
                        <ContestArenaSubmissionsTab submissions={submissions} />
                    </Box>
                )}
            </Box>
        </Card>
    );
};
