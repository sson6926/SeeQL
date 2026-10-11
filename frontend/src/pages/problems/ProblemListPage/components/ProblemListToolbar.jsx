import {Box, Grid} from "@mui/material";
import {Search} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {PROBLEM_DIFFICULTIES, PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

export const ProblemListToolbar = ({
    searchTerm,
    onSearchChange,
    selectedTopic,
    onTopicChange,
    selectedDifficulty,
    onDifficultyChange
}) => {
    return (
        <Box sx={{mb: 3}}>
            <Grid container spacing={2} sx={{alignItems: "center"}}>
                <Grid size={{xs: 12, md: 5}}>
                    <FormInput
                        variant="outlined"
                        placeholder="Tìm kiếm bài tập theo tiêu đề..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
                    />
                </Grid>
                <Grid size={{xs: 12, sm: 6, md: 3.5}}>
                    <FormSelect
                        value={selectedTopic}
                        onChange={(e) => onTopicChange(e.target.value)}
                        options={PROBLEM_TOPICS}
                    />
                </Grid>
                <Grid size={{xs: 12, sm: 6, md: 3.5}}>
                    <FormSelect
                        value={selectedDifficulty}
                        onChange={(e) => onDifficultyChange(e.target.value)}
                        options={PROBLEM_DIFFICULTIES}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};
