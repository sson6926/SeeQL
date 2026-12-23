import {useCallback, useEffect, useRef, useState} from "react";
import {CONTEST_EVENT_LOG_THROTTLE_MS, CONTEST_EVENT_TYPES} from "@constants/contestConstants.js";
import {logContestEvent} from "@services/contestService.js";
import {findCopiedSource, getCopySource, getCopySourceLabel, rememberCopiedText} from "@utils/contest/contestClipboard.js";

const isBlockedShortcut = (event) => {
    const key = String(event.key || "").toUpperCase();
    const hasModifier = event.ctrlKey || event.metaKey;

    if (key === "F12") return true;
    if (hasModifier && event.shiftKey && ["I", "J", "C"].includes(key)) return true;
    if (event.metaKey && event.altKey && ["I", "J", "C"].includes(key)) return true;
    if (hasModifier && ["U", "S"].includes(key)) return true;
    return false;
};

const describeShortcut = (event) => {
    const parts = [event.ctrlKey && "Ctrl", event.metaKey && "Meta", event.altKey && "Alt", event.shiftKey && "Shift"].filter(Boolean);
    return [...parts, String(event.key || "").toUpperCase()].join("+");
};

export const useContestProctoring = ({enabled = false, contestId, onViolation} = {}) => {
    const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));
    const [tabSwitchCount, setTabSwitchCount] = useState(0);
    const wasEnabledRef = useRef(enabled);
    const enabledRef = useRef(enabled);
    const intentionalExitRef = useRef(false);
    const lastLoggedAtRef = useRef({});

    const reportViolation = useCallback((type, message, detail, silent = false) => {
        if (!silent) onViolation?.(message);
        const now = Date.now();
        if (!contestId || now - (lastLoggedAtRef.current[type] || 0) < CONTEST_EVENT_LOG_THROTTLE_MS) return;
        lastLoggedAtRef.current[type] = now;
        logContestEvent(contestId, {type, message: detail ? `${message} Phím: ${detail}` : message}).catch(() => {});
    }, [contestId, onViolation]);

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
                intentionalExitRef.current = true;
                await document.exitFullscreen();
            }
        } catch {
            intentionalExitRef.current = false;
        }
    }, []);

    useEffect(() => {
        enabledRef.current = enabled;
    }, [enabled]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            const nextFullscreen = Boolean(document.fullscreenElement);
            setIsFullscreen(nextFullscreen);
            if (nextFullscreen) return;
            if (enabledRef.current && !intentionalExitRef.current) {
                reportViolation(CONTEST_EVENT_TYPES.FULLSCREEN_EXIT, "Phát hiện bạn thoát chế độ toàn màn hình trong thời gian thi.");
            }
            intentionalExitRef.current = false;
        };
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
    }, [reportViolation]);

    useEffect(() => {
        if (!enabled) {
            if (wasEnabledRef.current && document.fullscreenElement && document.exitFullscreen) {
                intentionalExitRef.current = true;
                document.exitFullscreen().catch(() => {});
            }
            wasEnabledRef.current = false;
            return;
        }
        wasEnabledRef.current = true;

        const handleContextMenu = (event) => {
            event.preventDefault();
            reportViolation(CONTEST_EVENT_TYPES.CONTEXT_MENU, "Không được phép sử dụng chuột phải trong thời gian thi.");
        };

        const handleKeyDown = (event) => {
            if (isBlockedShortcut(event)) {
                event.preventDefault();
                event.stopPropagation();
                reportViolation(CONTEST_EVENT_TYPES.BLOCKED_SHORTCUT, "Tổ hợp phím này bị vô hiệu hóa trong thời gian thi.", describeShortcut(event));
            }
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                setTabSwitchCount((prev) => prev + 1);
                reportViolation(CONTEST_EVENT_TYPES.TAB_HIDDEN, "Phát hiện bạn rời khỏi màn hình làm bài. Vui lòng tập trung làm bài thi.");
            }
        };

        const handleCopy = (event) => {
            const text = event.clipboardData?.getData("text/plain") || window.getSelection()?.toString() || "";
            if (!text) return;
            const source = getCopySource(event.target);
            rememberCopiedText(contestId, text, source);
            reportViolation(CONTEST_EVENT_TYPES.COPY, `Sao chép ${text.length} ký tự từ ${getCopySourceLabel(source)}.`, null, true);
        };

        const handlePaste = (event) => {
            const text = event.clipboardData?.getData("text/plain") ?? "";
            if (!text) return;
            const source = findCopiedSource(contestId, text);
            if (source) {
                reportViolation(CONTEST_EVENT_TYPES.PASTE_INTERNAL, `Dán ${text.length} ký tự, chép từ ${getCopySourceLabel(source)}.`, null, true);
                return;
            }
            reportViolation(CONTEST_EVENT_TYPES.PASTE_EXTERNAL, `Dán ${text.length} ký tự từ ngoài trang thi.`, null, true);
        };

        document.addEventListener("contextmenu", handleContextMenu);
        window.addEventListener("keydown", handleKeyDown, true);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        document.addEventListener("copy", handleCopy);
        document.addEventListener("cut", handleCopy);
        document.addEventListener("paste", handlePaste, true);

        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            window.removeEventListener("keydown", handleKeyDown, true);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            document.removeEventListener("copy", handleCopy);
            document.removeEventListener("cut", handleCopy);
            document.removeEventListener("paste", handlePaste, true);
        };
    }, [contestId, enabled, reportViolation]);

    return {
        isFullscreen,
        tabSwitchCount,
        enterFullscreen,
        exitFullscreen
    };
};