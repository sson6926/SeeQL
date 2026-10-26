import {Box, Typography} from "@mui/material";
import {CloudUploadOutlined} from "@mui/icons-material";

export const FileUploadDropzone = ({
    hasFiles = false,
    accept = "*/*",
    acceptLabel = "",
    maxSizeMB = 10,
    maxFiles = 1,
    onClick
}) => {
    return (
        <Box
            onClick={onClick}
            sx={{
                p: 3,
                textAlign: "center",
                borderRadius: 2,
                border: "2px dashed",
                borderColor: hasFiles ? "primary.main" : "divider",
                backgroundColor: "action.hover",
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                    borderColor: "primary.main",
                    backgroundColor: "action.hover"
                }
            }}
        >
            <Box sx={{display: "flex", flexDirection: "column", alignItems: "center", gap: 1}}>
                <CloudUploadOutlined
                    sx={{fontSize: 40, color: hasFiles ? "primary.main" : "text.secondary"}}
                />
                <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                    {hasFiles ? "Nhấn để chọn tệp tin khác" : "Nhấn để chọn tệp tin từ máy tính"}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    {acceptLabel ? `Hỗ trợ ${acceptLabel}` : accept !== "*/*" ? `Định dạng: ${accept}` : "Mọi định dạng"}
                    {` • Tối đa ${maxSizeMB} MB${maxFiles > 1 ? ` • Tối đa ${maxFiles} tệp` : ""}`}
                </Typography>
            </Box>
        </Box>
    );
};
