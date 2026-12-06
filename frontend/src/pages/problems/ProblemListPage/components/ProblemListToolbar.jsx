import {useState} from "react";
import {Box, Button, Card} from "@mui/material";
import {RotateLeftOutlined} from "@mui/icons-material";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {
    PROBLEM_DIFFICULTY_FILTER_OPTIONS,
    PROBLEM_STATUS_FILTER_OPTIONS,
    PROBLEM_VISIBILITY_FILTER_OPTIONS
} from "@constants/problemConstants.js";

export const ProblemListToolbar = ({
    searchTerm,
    onSearchChange,
    selectedDifficulty,
    onDifficultyChange,
    selectedStatus,
    onStatusChange,
    selectedVisibility,
    onVisibilityChange,
    onResetFilters,
    isFiltered = false,
    showStatusFilter = true,
    hideStatusDropdown = false,
    viewMode = "table",
    onViewModeChange
}) => {
    const [prevSearchTerm, setPrevSearchTerm] = useState(searchTerm);
    const [inputValue, setInputValue] = useState(searchTerm || "");

    if (prevSearchTerm !== searchTerm) {
        setPrevSearchTerm(searchTerm);
        setInputValue(searchTerm || "");
    }

    const handleSearch = () => {
        onSearchChange?.(inputValue.trim());
    };

    const handleReset = () => {
        setInputValue("");
        onResetFilters?.();
    };

    return (
        <Card
            elevation={0}
            sx={{
                p: 2,
                mb: 3,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: "column",
                gap: 1.5
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    alignItems: {xs: "stretch", md: "center"},
                    gap: 1.5,
                    width: "100%"
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0}}>
                    <ViewModeToggle viewMode={viewMode} onChange={onViewModeChange} />

                    <SearchBarInput
                        label="Tìm kiếm bài tập"
                        placeholder="Nhập tiêu đề hoặc từ khóa..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onSearch={handleSearch}
                        sx={{flex: 1, minWidth: 0}}
                    />
                </Box>

                {!showStatusFilter && (
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, width: {xs: "100%", md: "auto"}, flexShrink: 0}}>
                        <Box sx={{width: {xs: "100%", md: 180}}}>
                            <FormSelect
                                value={selectedDifficulty}
                                onChange={(e) => onDifficultyChange(e.target.value)}
                                options={PROBLEM_DIFFICULTY_FILTER_OPTIONS}
                            />
                        </Box>
                        <Button
                            variant="outlined"
                            color="inherit"
                            startIcon={<RotateLeftOutlined sx={{fontSize: 18}} />}
                            disabled={!isFiltered}
                            onClick={handleReset}
                            sx={{
                                height: 40,
                                px: 2,
                                whiteSpace: "nowrap",
                                borderRadius: 1.5,
                                borderColor: "divider",
                                textTransform: "none",
                                fontWeight: 600,
                                width: {xs: "100%", sm: "auto"}
                            }}
                        >
                            Đặt lại
                        </Button>
                    </Box>
                )}
            </Box>

            {showStatusFilter && (
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        alignItems: "center",
                        gap: 1.5,
                        width: "100%"
                    }}
                >
                    <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                        <FormSelect
                            value={selectedDifficulty}
                            onChange={(e) => onDifficultyChange(e.target.value)}
                            options={PROBLEM_DIFFICULTY_FILTER_OPTIONS}
                        />
                    </Box>

                    {!hideStatusDropdown && (
                        <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                            <FormSelect
                                value={selectedStatus}
                                onChange={(e) => onStatusChange(e.target.value)}
                                options={PROBLEM_STATUS_FILTER_OPTIONS}
                            />
                        </Box>
                    )}

                    <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                        <FormSelect
                            value={selectedVisibility}
                            onChange={(e) => onVisibilityChange(e.target.value)}
                            options={PROBLEM_VISIBILITY_FILTER_OPTIONS}
                        />
                    </Box>

                    <Button
                        variant="outlined"
                        color="inherit"
                        startIcon={<RotateLeftOutlined sx={{fontSize: 18}} />}
                        disabled={!isFiltered}
                        onClick={handleReset}
                        sx={{
                            height: 40,
                            px: 2,
                            whiteSpace: "nowrap",
                            borderRadius: 1.5,
                            borderColor: "divider",
                            textTransform: "none",
                            fontWeight: 600,
                            width: {xs: "100%", sm: "auto"}
                        }}
                    >
                        Đặt lại
                    </Button>
                </Box>
            )}
        </Card>
    );
};
