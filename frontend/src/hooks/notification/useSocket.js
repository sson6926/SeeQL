import {useEffect, useRef} from "react";
import {io} from "socket.io-client";
import {useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import {useAuth} from "@hooks/auth/useAuth.js";
import {SOCKET_CONFIG} from "@configs/socket/socketConfig.js";
import {getNotificationTypeConfig} from "@utils/notification/notificationRegistry.js";

const PROBLEM_REFRESH_TYPES = new Set([
    "PROBLEM_PUBLISH_SUCCEEDED",
    "PROBLEM_PUBLISH_FAILED",
    "PROBLEM_PUBLISHED",
    "PROBLEM_UPDATED"
]);

export const useSocket = () => {
    const {token, isAuthenticated} = useAuth();
    const queryClient = useQueryClient();
    const {enqueueSnackbar} = useSnackbar();
    const socketRef = useRef(null);

    useEffect(() => {
        if (!isAuthenticated || !token || !SOCKET_CONFIG.url) {
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
            }
            return;
        }

        const socket = io(SOCKET_CONFIG.url, {
            ...SOCKET_CONFIG.options,
            query: {token}
        });

        const syncNotifications = () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        };

        socket.on("connect", syncNotifications);
        socket.io.on("reconnect", syncNotifications);
        socket.on("connect_error", () => {
            // Keep UI quiet; periodic query polling serves as fallback if socket is unreachable.
        });

        socket.on("notification", (data) => {
            syncNotifications();
            if (PROBLEM_REFRESH_TYPES.has(data?.type)) {
                queryClient.invalidateQueries({queryKey: ["problems"]});
                queryClient.invalidateQueries({queryKey: ["problem"]});
            }
            const text = data?.message || data?.title;
            if (text) {
                const config = getNotificationTypeConfig(data?.type);
                enqueueSnackbar(text, {
                    variant: config.snackbarVariant || "info",
                    autoHideDuration: 6000
                });
            }
        });

        socketRef.current = socket;

        return () => {
            socket.io.off("reconnect", syncNotifications);
            socket.disconnect();
            socketRef.current = null;
        };
    }, [enqueueSnackbar, isAuthenticated, queryClient, token]);
};
