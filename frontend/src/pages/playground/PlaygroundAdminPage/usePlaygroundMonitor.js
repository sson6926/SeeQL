import {useEffect, useState} from "react";
import {connectPlaygroundAdminSocket} from "@services/playgroundService.js";

const MAX_SAMPLES = 30;

const buildSample = (state) => {
    const running = (state.sessions || []).filter((row) => row.status === "READY");
    if (running.some((row) => !row.usage)) return null;
    const cpu = running.reduce((acc, row) => acc + (row.usage?.cpu || 0), 0);
    const memory = running.reduce((acc, row) => acc + (row.usage?.memory || 0), 0);
    const at = state.serverTime || new Date().toISOString();
    const atMs = Date.parse(at) || Date.now();
    return {
        at,
        atMs,
        cpu: Number(cpu.toFixed(2)),
        memory: Number(memory.toFixed(1)),
        sessions: running.length
    };
};

export const usePlaygroundMonitor = () => {
    const [data, setData] = useState(null);
    const [samples, setSamples] = useState([]);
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
                    const serverMs = state.serverTime ? Date.parse(state.serverTime) : Date.now();
                    const offsetMs = Number.isFinite(serverMs) ? serverMs - Date.now() : 0;
                    setData({...state, offsetMs});
                    const sample = buildSample(state);
                    if (sample) {
                        setSamples((prev) => {
                            const last = prev[prev.length - 1];
                            if (last && Math.abs(sample.atMs - last.atMs) < 500) {
                                return [...prev.slice(0, -1), sample];
                            }
                            return [...prev.slice(-(MAX_SAMPLES - 1)), sample];
                        });
                    }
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

    return {data, samples, isOffline};
};
