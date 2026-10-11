import {useCallback} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {getProblemCreateUrl} from "@utils/problem/problemHelpers.js";
import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";

export const useProblemImport = ({onSuccess} = {}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const {showSuccess, showError} = useAppSnackbar();

    const handleDownloadTemplate = useCallback(() => {
        const blob = new Blob([sampleMarkdownTemplate], {type: "text/markdown;charset=utf-8"});
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "seeql-problem-template.md";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, []);

    const handleFileSelected = useCallback((file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            sessionStorage.setItem("imported_problem_markdown", content);
            showSuccess(`Đã tải lên tệp "${file.name}" thành công!`);
            if (onSuccess) onSuccess();
            const createUrl = getProblemCreateUrl(location.pathname);
            navigate(createUrl);
        };
        reader.onerror = () => {
            showError("Có lỗi xảy ra khi đọc tệp tin Markdown!");
        };
        reader.readAsText(file);
    }, [location.pathname, navigate, onSuccess, showError, showSuccess]);

    return {
        handleDownloadTemplate,
        handleFileSelected
    };
};
