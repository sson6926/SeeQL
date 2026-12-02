import {useState} from "react";
import {Box, Button, Card} from "@mui/material";
import {RotateLeftOutlined} from "@mui/icons-material";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {USER_ROLE_OPTIONS} from "@constants/userRoles.js";

export const UserListToolbar = ({
    searchTerm,
    onSearchChange,
    selectedRole,
    onRoleChange,
    onResetFilters,
    isFiltered = false,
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
                        label="Tìm kiếm người dùng"
                        placeholder="Nhập họ tên người dùng..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onSearch={handleSearch}
                        sx={{flex: 1, minWidth: 0}}
                    />
                </Box>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    alignItems: "center",
                    gap: 1.5,
                    width: "100%"
                }}
            >
                <Box sx={{width: {xs: "100%", sm: 260}, minWidth: 0}}>
                    <FormSelect
                        value={selectedRole}
                        onChange={(e) => onRoleChange(e.target.value)}
                        options={USER_ROLE_OPTIONS}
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
        </Card>
    );
};
