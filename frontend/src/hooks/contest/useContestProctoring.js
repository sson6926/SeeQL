import {useCallback, useEffect, useRef, useState} from "react";

const isBlockedShortcut = (event) => {
    const key = String(event.key || "").toUpperCase();
    const hasModifier = event.ctrlKey || event.metaKey;

    if (key === "F12") return true;
    if (hasModifier && event.shiftKey && ["I", "J", "C"].includes(key)) return true;
    if (event.metaKey && event.altKey && ["I", "J", "C"].includes(key)) return true;
    if (hasModifier && ["U", "S"].includes(key)) return true;
    return false;
};

export const useContestProctoring = ({enabled = false, onViolation} = {}) => {
    const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));
    const [tabSwitchCount, setTabSwitchCount] = useState(0);
    const wasEnabledRef = useRef(enabled);

    const enterFullscreen = useCallback(async () => {
        try {
            if (!document.fullscreenElement && document.documentElement?.requestFullscreen) {
                await document.documentElement.requestFullscreen();
            }
        } catch {
            onViolation?.("Trình duyệt không thể bật toàn màn hình tự động. Vui lòng thử lại.");
        }
    }, [onViolation]);

    const exitFullscreen = useCallback(async () => {
        try {
            if (document.fullscreenElement && document.exitFullscreen) {
                await document.exitFullscreen();
            }
        } catch {
            // Ignore browser exit errors when already outside fullscreen
        }
    }, []);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(Boolean(document.fullscreenElement));
        };
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
    }, []);

    useEffect(() => {
        if (!enabled) {
            if (wasEnabledRef.current && document.fullscreenElement && document.exitFullscreen) {
                document.exitFullscreen().catch(() => {});
            }
            wasEnabledRef.current = false;
            return;
        }
        wasEnabledRef.current = true;

        const handleContextMenu = (event) => {
            event.preventDefault();
            onViolation?.("Không được phép sử dụng chuột phải trong thời gian thi.");
        };

        const handleKeyDown = (event) => {
            if (isBlockedShortcut(event)) {
                event.preventDefault();
                event.stopPropagation();
                onViolation?.("Tổ hợp phím này bị vô hiệu hóa trong thời gian thi.");
            }
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                setTabSwitchCount((prev) => prev + 1);
                onViolation?.("Phát hiện bạn rời khỏi màn hình làm bài. Vui lòng tập trung làm bài thi.");
            }
        };

        document.addEventListener("contextmenu", handleContextMenu);
        window.addEventListener("keydown", handleKeyDown, true);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            window.removeEventListener("keydown", handleKeyDown, true);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [enabled, onViolation]);

    return {
        isFullscreen,
        tabSwitchCount,
        enterFullscreen,
        exitFullscreen
    };
};
