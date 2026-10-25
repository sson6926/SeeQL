import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Typography} from "@mui/material";
import {CloudDownloadOutlined, CloudUploadOutlined} from "@mui/icons-material";
import {useFileUpload} from "./useFileUpload.js";
import {FileUploadDropzone} from "./components/FileUploadDropzone.jsx";
import {FileUploadFileList} from "./components/FileUploadFileList.jsx";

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
    const {
        fileInputRef,
        selectedFiles,
        errorMessage,
        isMultiple,
        openFileDialog,
        handleFileChange,
        handleRemoveFile,
        handleConfirm,
        handleClose
    } = useFileUpload({
        maxFiles,
        maxSizeMB,
        onFileSelected,
        onClose
    });

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="file-upload-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 600,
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
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 1.5,
                    color: "text.primary"
                }}
            >
                <CloudUploadOutlined sx={{color: "primary.main", fontSize: 24}} />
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

                <FileUploadDropzone
                    hasFiles={selectedFiles.length > 0}
                    accept={accept}
                    acceptLabel={acceptLabel}
                    maxSizeMB={maxSizeMB}
                    maxFiles={maxFiles}
                    onClick={openFileDialog}
                />

                {errorMessage && (
                    <Typography variant="caption" sx={{color: "error.main", fontWeight: 600, mt: 1, display: "block"}}>
                        {errorMessage}
                    </Typography>
                )}

                <FileUploadFileList files={selectedFiles} onRemove={handleRemoveFile} />

                {onDownloadTemplate && (
                    <>
                        <Divider sx={{my: 2.5}} />
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 1
                            }}
                        >
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Chưa có tệp tin mẫu chuẩn?
                            </Typography>
                            <Button
                                size="small"
                                variant="text"
                                startIcon={<CloudDownloadOutlined />}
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
