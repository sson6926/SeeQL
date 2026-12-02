export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "";

export const SOCKET_OPTIONS = {
    transports: ["websocket", "polling"],
    timeout: 5000,
    reconnectionAttempts: 5,
    reconnectionDelay: 3000
};

export const SOCKET_CONFIG = {
    url: SOCKET_URL,
    options: SOCKET_OPTIONS
};