import {CONTEST_CLIPBOARD_HISTORY_SIZE} from "@constants/contestConstants.js";

const EDITOR_SELECTOR = ".monaco-editor";

const SOURCE_LABELS = {
    EDITOR: "trình soạn thảo",
    PAGE: "nội dung trang thi"
};

const storageKey = (contestId) => `contestClipboard:${contestId}`;

const readHistory = (contestId) => {
    try {
        const raw = sessionStorage.getItem(storageKey(contestId));
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const getCopySource = (target) => (target?.closest?.(EDITOR_SELECTOR) ? "EDITOR" : "PAGE");

export const getCopySourceLabel = (source) => SOURCE_LABELS[source];

export const rememberCopiedText = (contestId, text, source) => {
    if (!contestId || !text) return;
    const history = readHistory(contestId).filter((item) => item.text !== text);
    const next = [{text, source}, ...history].slice(0, CONTEST_CLIPBOARD_HISTORY_SIZE);
    try {
        sessionStorage.setItem(storageKey(contestId), JSON.stringify(next));
    } catch {
        sessionStorage.removeItem(storageKey(contestId));
    }
};

export const findCopiedSource = (contestId, text) => {
    if (!contestId || !text) return null;
    return readHistory(contestId).find((item) => item.text === text)?.source ?? null;
};