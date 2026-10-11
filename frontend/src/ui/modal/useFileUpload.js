import {useRef, useState} from "react";

export const useFileUpload = ({
    maxFiles = 1,
    maxSizeMB = 10,
    onFileSelected,
    onClose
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

    const openFileDialog = () => {
        fileInputRef.current?.click();
    };

    return {
        fileInputRef,
        selectedFiles,
        errorMessage,
        isMultiple,
        openFileDialog,
        handleFileChange,
        handleRemoveFile,
        handleConfirm,
        handleClose
    };
};
