import {Box, IconButton, Typography} from "@mui/material";
import {Close, InsertDriveFile} from "@mui/icons-material";

const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
};

export const FileUploadFileList = ({files = [], onRemove}) => {
    if (!files || files.length === 0) return null;

    return (
        <Box sx={{mt: 2, display: "flex", flexDirection: "column", gap: 1}}>
            {files.map((file, idx) => (
                <Box
                    key={idx}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 1.25,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "background.paper"
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25, minWidth: 0}}>
                        <InsertDriveFile sx={{fontSize: 24, color: "primary.main", flexShrink: 0}} />
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="body2" sx={{fontWeight: 600, noWrap: true}}>
                                {file.name}
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                {formatFileSize(file.size)}
                            </Typography>
                        </Box>
                    </Box>
                    <IconButton
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove(idx);
                        }}
                        sx={{color: "text.secondary", "&:hover": {color: "error.main"}}}
                    >
                        <Close fontSize="small" />
                    </IconButton>
                </Box>
            ))}
        </Box>
    );
};
