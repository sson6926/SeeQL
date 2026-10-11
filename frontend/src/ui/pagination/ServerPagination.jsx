import {useState} from "react";
import {Box, FormControl, InputLabel, MenuItem, Pagination, Select, TextField, Typography} from "@mui/material";

export const ServerPagination = ({
    page = 0,
    pageSize = 10,
    rowCount = 0,
    onPageChange = () => {},
    onPageSizeChange = () => {},
    pageSizeOptions = [5, 10, 20, 50, 100],
    sx = {}
}) => {
    const [goto, setGoto] = useState("");

    const totalPages = Math.ceil(rowCount / pageSize);

    if (!totalPages || totalPages <= 0) return null;

    const handleGotoKeyDown = (e) => {
        if (e.key === "Enter") {
            let value = Number(goto);
            if (!value || value < 1) value = 1;
            if (value > totalPages) value = totalPages;
            onPageChange(value - 1);
            setGoto("");
        }
    };

    return (
        <Box
            sx={{
                mt: 3,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: {xs: 1.5, sm: 2},
                flexWrap: "wrap",
                p: {xs: 1, sm: 1.5},
                ...sx
            }}
        >
            <Pagination
                page={page + 1}
                count={totalPages}
                onChange={(_, value) => onPageChange(value - 1)}
                showFirstButton
                showLastButton
                size="small"
                color="primary"
                sx={{
                    "& .MuiPaginationItem-root": {
                        fontSize: "0.8125rem"
                    }
                }}
            />

            <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                <Typography variant="body2" sx={{color: "text.secondary", fontSize: "0.8125rem", whiteSpace: "nowrap"}}>
                    Đến trang:
                </Typography>
                <TextField
                    size="small"
                    type="number"
                    placeholder={`1-${totalPages}`}
                    value={goto}
                    onChange={(e) => setGoto(e.target.value)}
                    onKeyDown={handleGotoKeyDown}
                    slotProps={{
                        input: {
                            sx: {
                                borderRadius: 1.5,
                                fontSize: "0.8125rem",
                                height: 32,
                                width: 64,
                                "& input": {
                                    textAlign: "center",
                                    py: 0.5,
                                    px: 0.75,
                                    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
                                        WebkitAppearance: "none",
                                        margin: 0
                                    },
                                    MozAppearance: "textfield"
                                }
                            }
                        },
                        htmlInput: {
                            min: 1,
                            max: totalPages,
                            "aria-label": "Đi đến trang"
                        }
                    }}
                />
            </Box>

            <Typography variant="body2" sx={{color: "text.secondary", fontSize: "0.8125rem", whiteSpace: "nowrap"}}>
                Tổng: <Box component="span" sx={{fontWeight: 600, color: "text.primary"}}>{rowCount}</Box> bản ghi
            </Typography>

            <FormControl size="small">
                <InputLabel sx={{fontSize: "0.8125rem"}}>Số dòng</InputLabel>
                <Select
                    value={pageSize}
                    label="Số dòng"
                    onChange={(e) => onPageSizeChange(Number(e.target.value))}
                    slotProps={{
                        input: {sx: {borderRadius: 1.5, fontSize: "0.8125rem", height: 32}},
                        paper: {sx: {borderRadius: 1.5}}
                    }}
                    sx={{width: 115, fontSize: "0.8125rem", height: 32}}
                >
                    {pageSizeOptions.map((size) => (
                        <MenuItem key={size} value={size} sx={{fontSize: "0.8125rem"}}>
                            {size} dòng
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
    );
};

export default ServerPagination;
