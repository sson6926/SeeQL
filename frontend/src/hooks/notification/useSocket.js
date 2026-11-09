import {useEffect, useRef} from "react";
import {io} from "socket.io-client";
import {useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import {useAuth} from "@hooks/auth/useAuth.js";
import {SOCKET_CONFIG} from "@configs/socket/socketConfig.js";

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

        socket.on("connect_error", () => {
        });

        socket.on("notification", (data) => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
            if (data?.message) {
                enqueueSnackbar(data.message, {
                    variant: "info",
                    autoHideDuration: 5000
                });
            }
        });

        socketRef.current = socket;

        return () => {
            socket.disconnect();
            socketRef.current = null;
        };
    }, [enqueueSnackbar, isAuthenticated, queryClient, token]);
};