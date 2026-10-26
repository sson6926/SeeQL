import {useState, useEffect} from "react";

export const useEmailCooldown = (storageKey = "email_cooldowns", durationMs = 60000) => {
    const [cooldowns, setCooldowns] = useState(() => {
        try {
            const stored = sessionStorage.getItem(storageKey);
            return stored ? JSON.parse(stored) : {};
        } catch {
            return {};
        }
    });

    const [activeEmail, setActiveEmail] = useState(() => {
        try {
            const stored = sessionStorage.getItem(storageKey);
            if (stored) {
                const parsed = JSON.parse(stored);
                const active = Object.keys(parsed).find((mail) => parsed[mail] > Date.now());
                return active || "";
            }
        } catch {
            return "";
        }
        return "";
    });
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        sessionStorage.setItem(storageKey, JSON.stringify(cooldowns));
    }, [cooldowns, storageKey]);

    useEffect(() => {
        const tick = () => {
            const now = Date.now();
            setCooldowns((prev) => {
                const updated = {...prev};
                let changed = false;
                Object.keys(updated).forEach((m) => {
                    if (updated[m] <= now) {
                        delete updated[m];
                        changed = true;
                    }
                });
                return changed ? updated : prev;
            });

            const expiry = cooldowns[activeEmail];
            setTimeLeft(expiry ? Math.max(0, Math.ceil((expiry - now) / 1000)) : 0);
        };

        const timeoutId = setTimeout(tick, 0);
        const intervalId = setInterval(tick, 1000);

        return () => {
            clearTimeout(timeoutId);
            clearInterval(intervalId);
        };
    }, [activeEmail, cooldowns]);

    const startCooldown = (email) => {
        const cleanEmail = email.trim().toLowerCase();
        const expiry = Date.now() + durationMs;
        setCooldowns((prev) => ({...prev, [cleanEmail]: expiry}));
        setActiveEmail(cleanEmail);
        setTimeLeft(Math.ceil(durationMs / 1000));
    };

    const clearCooldown = (email) => {
        const cleanEmail = email.trim().toLowerCase();
        setCooldowns((prev) => {
            const updated = {...prev};
            delete updated[cleanEmail];
            return updated;
        });
        if (activeEmail === cleanEmail) {
            setActiveEmail("");
            setTimeLeft(0);
        }
    };

    const getEmailTimeLeft = (email) => {
        if (!email) return 0;
        const cleanEmail = email.trim().toLowerCase();
        const expiry = cooldowns[cleanEmail];
        if (!expiry) return 0;
        const remaining = Math.ceil((expiry - Date.now()) / 1000);
        return remaining > 0 ? remaining : 0;
    };

    return {
        timeLeft,
        activeEmail,
        setActiveEmail: (email) => setActiveEmail(email ? email.trim().toLowerCase() : ""),
        startCooldown,
        clearCooldown,
        getEmailTimeLeft,
        isCooldownActive: (email) => getEmailTimeLeft(email) > 0,
    };
};
