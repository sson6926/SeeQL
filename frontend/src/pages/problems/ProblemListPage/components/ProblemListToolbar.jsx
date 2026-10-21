import {useState} from "react";
import {Box, Card} from "@mui/material";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";

const DIFFICULTY_OPTIONS = [
    {value: "", label: "Tất cả độ khó"},
    {value: "EASY", label: "Dễ"},
    {value: "MEDIUM", label: "Trung bình"},
    {value: "HARD", label: "Khó"}
];

const STATUS_OPTIONS = [
    {value: "", label: "Tất cả trạng thái"},
    {value: "PUBLISHED", label: "Đã xuất bản"},
    {value: "DRAFT", label: "Bản nháp"},
    {value: "ARCHIVED", label: "Lưu trữ"}
];

export const ProblemListToolbar = ({
    searchTerm,
    onSearchChange,
    selectedDifficulty,
    onDifficultyChange,
    selectedStatus,
    onStatusChange,
    showStatusFilter = true,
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
                    <Box sx={{width: {xs: "100%", md: "auto"}, minWidth: 0, maxWidth: {md: 200}, flexShrink: 0}}>
                        <FormSelect
                            value={selectedDifficulty}
                            onChange={(e) => onDifficultyChange(e.target.value)}
                            options={DIFFICULTY_OPTIONS}
                        />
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
                            options={DIFFICULTY_OPTIONS}
                        />
                    </Box>

                    <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                        <FormSelect
                            value={selectedStatus}
                            onChange={(e) => onStatusChange(e.target.value)}
                            options={STATUS_OPTIONS}
                        />
                    </Box>
                </Box>
            )}
        </Card>
    );
};
