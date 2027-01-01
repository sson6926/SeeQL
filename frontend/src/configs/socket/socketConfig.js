const resolvedOrigin = typeof window !== "undefined" ? window.location.origin : "";

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || resolvedOrigin;

export const SOCKET_OPTIONS = {
    path: "/socket.io",
    transports: ["websocket", "polling"],
    timeout: 5000,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 2000,
    reconnectionDelayMax: 10000
};

export const SOCKET_CONFIG = {
    url: SOCKET_URL,
    options: SOCKET_OPTIONS
};
