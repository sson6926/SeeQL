import {Link} from "react-router-dom";
import {Box, Button, ButtonGroup, Menu, MenuItem} from "@mui/material";
import {Add, ArrowDropDown, CloudUploadOutlined} from "@mui/icons-material";

export const ProblemCreateButtonGroup = ({createUrl, menu, onImportClick}) => {
    const {anchorEl, onOpen, onClose} = menu || {};

    return (
        <Box sx={{display: "flex", gap: 1.5, alignSelf: {xs: "flex-start", sm: "auto"}}}>
            <ButtonGroup
                variant="contained"
                color="primary"
                size="medium"
                sx={{
                    boxShadow: "none",
                    borderRadius: 1.5,
                    "& .MuiButtonGroup-grouped": {
                        borderColor: (theme) =>
                            theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.2)" : undefined
                    }
                }}
            >
                <Button
                    component={Link}
                    to={createUrl}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2,
                        py: 0.75,
                        whiteSpace: "nowrap"
                    }}
                >
                    + Tạo bài tập
                </Button>
                <Button
                    size="medium"
                    onClick={onOpen}
                    sx={{px: 0.75, boxShadow: "none"}}
                    aria-label="Tùy chọn tạo bài tập"
                >
                    <ArrowDropDown sx={{fontSize: 18}} />
                </Button>
            </ButtonGroup>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={onClose}
                slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 200, mt: 0.5}}}}
            >
                <MenuItem
                    component={Link}
                    to={createUrl}
                    onClick={onClose}
                    sx={{fontSize: "0.875rem"}}
                >
                    <Add sx={{fontSize: 18, mr: 1, color: "text.secondary"}} />
                    Tạo thủ công
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        onClose?.();
                        onImportClick?.();
                    }}
                    sx={{fontSize: "0.875rem"}}
                >
                    <CloudUploadOutlined sx={{fontSize: 18, mr: 1, color: "text.secondary"}} />
                    Nhập từ file Markdown (.md)
                </MenuItem>
            </Menu>
        </Box>
    );
};
