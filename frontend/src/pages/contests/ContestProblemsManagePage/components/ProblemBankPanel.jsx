import {
    Box,
    Button,
    Chip,
    InputAdornment,
    Pagination,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {Add, MenuBookOutlined, Search} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemTopicDisplay} from "@utils/problem/problemHelpers.js";

const DIFFICULTIES = [
    {key: "ALL", label: "Tất cả"},
    {key: "EASY", label: "Dễ"},
    {key: "MEDIUM", label: "Trung bình"},
    {key: "HARD", label: "Khó"}
];

export const ProblemBankPanel = ({
    bankProblems = [],
    searchTerm = "",
    onSearchChange = () => {},
    difficultyFilter = "ALL",
    onDifficultyChange = () => {},
    page = 1,
    totalPages = 1,
    totalCount = 0,
    onPageChange = () => {},
    onAddProblem = () => {}
}) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5, flexShrink: 0}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <MenuBookOutlined sx={{color: "primary.main", fontSize: 20}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Ngân hàng bài tập
                    </Typography>
                </Box>
                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                    {totalCount} câu hỏi khả dụng
                </Typography>
            </Box>

            <TextField
                size="small"
                fullWidth
                placeholder="Tìm kiếm bài tập theo tên..."
                value={searchTerm}
                onChange={(e) => {
                    onSearchChange(e.target.value);
                    onPageChange(1);
                }}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search sx={{color: "text.secondary", fontSize: 18}} />
                            </InputAdornment>
                        )
                    }
                }}
                sx={{
                    mb: 1.25,
                    flexShrink: 0,
                    "& .MuiOutlinedInput-root": {borderRadius: 1.5, bgcolor: "action.hover"}
                }}
            />

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1.5,
                    gap: 1,
                    flexShrink: 0,
                    flexWrap: "wrap"
                }}
            >
                <Stack direction="row" spacing={0.75} sx={{flexWrap: "wrap", gap: 0.5}}>
                    {DIFFICULTIES.map((diff) => (
                        <Chip
                            key={diff.key}
                            label={diff.label}
                            size="small"
                            clickable
                            onClick={() => {
                                onDifficultyChange(diff.key);
                                onPageChange(1);
                            }}
                            color={difficultyFilter === diff.key ? "primary" : "default"}
                            variant={difficultyFilter === diff.key ? "filled" : "outlined"}
                            sx={{fontWeight: 600, fontSize: "0.75rem", height: 24, borderRadius: 1}}
                        />
                    ))}
                </Stack>

                {totalPages > 1 && (
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(_, val) => onPageChange(val)}
                        size="small"
                        color="primary"
                        sx={{
                            "& .MuiPaginationItem-root": {minWidth: 26, height: 26, fontSize: "0.75rem"}
                        }}
                    />
                )}
            </Box>

            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    pr: 0.5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    "&::-webkit-scrollbar": {width: 5},
                    "&::-webkit-scrollbar-thumb": {bgcolor: "divider", borderRadius: 3}
                }}
            >
                {bankProblems.length === 0 ? (
                    <Box sx={{py: 6, textAlign: "center", color: "text.secondary", my: "auto"}}>
                        <Typography variant="body2">Tất cả bài tập phù hợp đã được thêm vào đề thi</Typography>
                    </Box>
                ) : (
                    bankProblems.map((prob) => {
                        const tagProps = getDifficultyTagProps(prob.difficulty);
                        const topicDisplay = getProblemTopicDisplay(prob);
                        return (
                            <Box
                                key={prob.id}
                                sx={{
                                    p: 1.25,
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 1.25,
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        borderColor: "primary.main",
                                        bgcolor: "action.hover"
                                    }
                                }}
                            >
                                <Box sx={{minWidth: 0, flex: 1}}>
                                    <Typography
                                        variant="subtitle2"
                                        noWrap
                                        sx={{fontWeight: 600, mb: 0.5, color: "text.primary", fontSize: "0.85rem"}}
                                    >
                                        {prob.title}
                                    </Typography>
                                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{flexWrap: "wrap", gap: 0.5}}>
                                        <TagBadge color={tagProps.color} size="small">
                                            {tagProps.label}
                                        </TagBadge>
                                        {topicDisplay && (
                                            <Chip
                                                label={topicDisplay}
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    height: 20,
                                                    fontSize: "0.6875rem",
                                                    fontWeight: 600,
                                                    color: "text.secondary",
                                                    borderColor: "divider",
                                                    bgcolor: "action.hover",
                                                    borderRadius: 1
                                                }}
                                            />
                                        )}
                                    </Stack>
                                </Box>

                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                    onClick={() => onAddProblem(prob)}
                                    startIcon={<Add sx={{fontSize: 16}} />}
                                    sx={{
                                        textTransform: "none",
                                        fontWeight: 600,
                                        borderRadius: 1.5,
                                        px: 1.5,
                                        py: 0.35,
                                        fontSize: "0.75rem",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    Thêm
                                </Button>
                            </Box>
                        );
                    })
                )}
            </Box>
        </Paper>
    );
};
