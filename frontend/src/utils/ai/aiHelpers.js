import {AI_TURN_STATUS} from "@constants/aiConstants.js";

export const getAiErrorMessage = (error, fallback) => {
    const detail = error?.response?.data?.detail;
    return typeof detail === "string" && detail ? detail : fallback;
};

export const parseSseEvent = (block) => {
    let name = "message";
    const dataLines = [];
    block.split("\n").forEach((line) => {
        if (line.startsWith("event:")) name = line.slice(6).trim();
        if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
    });
    if (dataLines.length === 0) return null;
    return {name, data: JSON.parse(dataLines.join("\n"))};
};

export const readSseStream = async (stream, onEvent) => {
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
        const {value, done} = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, {stream: true}).replace(/\r/g, "");
        let boundary = buffer.indexOf("\n\n");
        while (boundary !== -1) {
            const event = parseSseEvent(buffer.slice(0, boundary));
            buffer = buffer.slice(boundary + 2);
            if (event) onEvent(event);
            boundary = buffer.indexOf("\n\n");
        }
    }
};

const parseUserContent = (content) => {
    try {
        const parsed = JSON.parse(content);
        return {text: parsed.message || "", sql: parsed.sql || ""};
    } catch {
        return {text: content || "", sql: ""};
    }
};

export const createUserMessage = (id, text, sql) => ({id, role: "user", content: text, sql});

export const createAssistantMessage = (id, extra = {}) => ({
    id,
    role: "assistant",
    content: "",
    status: AI_TURN_STATUS.RUNNING,
    toolNames: [],
    errorMessage: "",
    ...extra
});

export const mapTurnsToMessages = (turns = []) => turns.flatMap((turn) => {
    const userMessage = turn.messages.find((message) => message.role === "user");
    const {text, sql} = parseUserContent(userMessage?.content);
    const answer = turn.messages
        .filter((message) => message.role === "assistant" && message.content)
        .map((message) => message.content)
        .join("\n\n");
    return [
        createUserMessage(`${turn.id}-user`, text, sql),
        createAssistantMessage(`${turn.id}-assistant`, {
            content: answer,
            status: turn.status,
            toolNames: turn.tools.map((tool) => tool.name)
        })
    ];
});

export const mapDiagnoseMarkers = (markers = []) => markers.map((marker) => ({
    line: marker.line,
    startColumn: marker.start_col,
    endColumn: marker.end_col,
    severity: marker.severity,
    message: marker.message
}));

export const maskApiKey = (apiKey, visibleLength) => (apiKey ? `••••${apiKey.slice(-visibleLength)}` : "");

export const buildConversationTitle = (text, maxLength) => {
    const singleLine = text.replace(/\s+/g, " ").trim();
    return singleLine.length > maxLength ? `${singleLine.slice(0, maxLength).trim()}...` : singleLine;
};