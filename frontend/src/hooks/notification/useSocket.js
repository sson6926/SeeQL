import {useEffect, useRef} from "react";
import {io} from "socket.io-client";
import {useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import {useAuth} from "@hooks/auth/useAuth.js";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:9092";

export const useSocket = () => {
    const {token, isAuthenticated} = useAuth();
    const queryClient = useQueryClient();
    const {enqueueSnackbar} = useSnackbar();
    const socketRef = useRef(null);

    useEffect(() => {
        if (!isAuthenticated || !token) {
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
            }
            return;
        }

        const socket = io(SOCKET_URL, {
            query: {token},
            transports: ["websocket", "polling"],
            reconnectionAttempts: 5,
            reconnectionDelay: 3000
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
