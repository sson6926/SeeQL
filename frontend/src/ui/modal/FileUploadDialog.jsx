import {useRef, useState} from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    Typography
} from "@mui/material";
import {Close, CloudDownload, CloudUpload, InsertDriveFile} from "@mui/icons-material";

export const FileUploadDialog = ({
                                     open = false,
                                     onClose,
                                     onFileSelected,
                                     title = "Tải lên tệp tin",
                                     description = "Chọn hoặc kéo thả tệp tin từ máy tính của bạn để tải lên hệ thống.",
                                     accept = "*/*",
                                     acceptLabel = "",
                                     maxSizeMB = 10,
                                     maxFiles = 1,
                                     confirmText = "Tiến hành tải lên",
                                     cancelText = "Hủy bỏ",
                                     templateButtonText,
                                     onDownloadTemplate,
                                     sx = {},
                                     ...props
                                 }) => {
    const fileInputRef = useRef(null);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    const isMultiple = maxFiles > 1;

    const validateAndSetFiles = (fileList) => {
        setErrorMessage("");
        const filesArray = Array.from(fileList || []);
        if (filesArray.length === 0) return;

        if (filesArray.length > maxFiles) {
            setErrorMessage(`Chỉ được phép tải lên tối đa ${maxFiles} tệp tin.`);
            return;
        }

        const maxSizeBytes = maxSizeMB * 1024 * 1024;
        for (const file of filesArray) {
            if (file.size > maxSizeBytes) {
                setErrorMessage(`Tệp "${file.name}" vượt quá dung lượng cho phép (${maxSizeMB} MB).`);
                return;
            }
        }

        setSelectedFiles(filesArray);
    };

    const handleFileChange = (e) => {
        validateAndSetFiles(e.target.files);
    };

    const handleRemoveFile = (index) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
        setErrorMessage("");
    };

    const handleConfirm = () => {
        if (selectedFiles.length > 0) {
            if (isMultiple) {
                onFileSelected?.(selectedFiles);
            } else {
                onFileSelected?.(selectedFiles[0]);
            }
            handleClose();
        }
    };

    const handleClose = () => {
        setSelectedFiles([]);
        setErrorMessage("");
        onClose?.();
    };

    const formatFileSize = (bytes) => {
        if (!bytes || bytes === 0) return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="file-upload-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 520,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider",
                        ...sx
                    }
                }
            }}
            {...props}
        >
            <input
                type="file"
                ref={fileInputRef}
                accept={accept}
                multiple={isMultiple}
                style={{display: "none"}}
                onChange={handleFileChange}
            />

            <DialogTitle
                id="file-upload-dialog-title"
                sx={{
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 1.5,
                    color: "text.primary"
                }}
            >
                {title}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                {description && (
                    <Typography
                        variant="body2"
                        sx={{color: "text.secondary", mb: 2, fontSize: "0.875rem", lineHeight: 1.6}}
                    >
                        {description}
                    </Typography>
                )}

                <Box
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                        p: 3,
                        textAlign: "center",
                        borderRadius: 2,
                        border: "2px dashed",
                        borderColor: selectedFiles.length > 0 ? "primary.main" : "divider",
                        backgroundColor: selectedFiles.length > 0 ? "action.hover" : "action.hover",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        "&:hover": {
                            borderColor: "primary.main",
                            backgroundColor: "action.hover"
                        }
                    }}
                >
                    <Box sx={{display: "flex", flexDirection: "column", alignItems: "center", gap: 1}}>
                        <CloudUpload
                            sx={{fontSize: 40, color: selectedFiles.length > 0 ? "primary.main" : "text.secondary"}}/>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                            {selectedFiles.length > 0 ? "Nhấn để chọn tệp tin khác" : "Nhấn để chọn tệp tin từ máy tính"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {acceptLabel ? `Hỗ trợ ${acceptLabel}` : accept !== "*/*" ? `Định dạng: ${accept}` : "Mọi định dạng"}
                            {` • Tối đa ${maxSizeMB} MB${maxFiles > 1 ? ` • Tối đa ${maxFiles} tệp` : ""}`}
                        </Typography>
                    </Box>
                </Box>

                {errorMessage && (
                    <Typography variant="caption" sx={{color: "error.main", fontWeight: 600, mt: 1, display: "block"}}>
                        {errorMessage}
                    </Typography>
                )}

                {selectedFiles.length > 0 && (
                    <Box sx={{mt: 2, display: "flex", flexDirection: "column", gap: 1}}>
                        {selectedFiles.map((file, idx) => (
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
                                    <InsertDriveFile sx={{fontSize: 24, color: "primary.main", flexShrink: 0}}/>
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
                                        handleRemoveFile(idx);
                                    }}
                                    sx={{color: "text.secondary", "&:hover": {color: "error.main"}}}
                                >
                                    <Close fontSize="small"/>
                                </IconButton>
                            </Box>
                        ))}
                    </Box>
                )}

                {onDownloadTemplate && (
                    <>
                        <Divider sx={{my: 2.5}}/>
                        <Box sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1
                        }}>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Chưa có tệp tin mẫu chuẩn?
                            </Typography>
                            <Button
                                size="small"
                                variant="text"
                                startIcon={<CloudDownload/>}
                                onClick={onDownloadTemplate}
                                sx={{textTransform: "none", fontWeight: 600, fontSize: "0.8125rem"}}
                            >
                                {templateButtonText || "Tải tệp mẫu về máy"}
                            </Button>
                        </Box>
                    </>
                )}
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={handleClose}
                    variant="text"
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary",
                        "&:hover": {color: "text.primary", backgroundColor: "action.hover"}
                    }}
                >
                    {cancelText}
                </Button>
                <Button
                    onClick={handleConfirm}
                    disabled={selectedFiles.length === 0}
                    variant="contained"
                    color="primary"
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default FileUploadDialog;
