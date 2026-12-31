import {useEffect, useState} from "react";
import {connectPlaygroundAdminSocket} from "@services/playgroundService.js";

export const usePlaygroundMonitor = () => {
    const [data, setData] = useState(null);
    const [isOffline, setIsOffline] = useState(false);

    useEffect(() => {
        let stopped = false;
        let socket = null;
        let retryTimer = null;

        const scheduleRetry = () => {
            if (stopped) return;
            setIsOffline(true);
            retryTimer = setTimeout(openConnection, 4000);
        };

        async function openConnection() {
            try {
                socket = await connectPlaygroundAdminSocket();
                if (stopped) {
                    socket.close();
                    return;
                }
                socket.onmessage = (event) => {
                    const state = JSON.parse(event.data);
                    setData({...state, offset: state.serverTime - Date.now() / 1000});
                    setIsOffline(false);
                };
                socket.onclose = (event) => {
                    if (stopped) return;
                    if (event.code === 1000) openConnection();
                    else scheduleRetry();
                };
            } catch (error) {
                if (error.response?.status === 403) {
                    setData(null);
                    setIsOffline(true);
                } else {
                    scheduleRetry();
                }
            }
        }

        openConnection();

        return () => {
            stopped = true;
            clearTimeout(retryTimer);
            socket?.close();
        };
    }, []);

    return {data, isOffline};
};
