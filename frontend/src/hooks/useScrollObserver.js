import {useEffect, useState} from "react";
import {SCROLL_BUFFER, SCROLL_OFFSET} from "@configs/components/scroll.config.js";

export const useScrollObserver = (sectionIds, offset = SCROLL_OFFSET) => {
    const [activeId, setActiveId] = useState(null);

    useEffect(() => {
        const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

        if (sections.length === 0) {
            const frameId = requestAnimationFrame(() => {
                setActiveId(prev => prev !== null ? null : prev);
            });
            return () => cancelAnimationFrame(frameId);
        }

        const handleScroll = () => {
            const scrollY = window.scrollY;
            let current = null;

            for (const el of sections) {
                if (scrollY >= el.offsetTop - offset - SCROLL_BUFFER) current = el.id;
            }

            setActiveId(current ?? sections[0].id);
        };

        const animationFrameId = requestAnimationFrame(handleScroll);
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [sectionIds, offset]);

    return activeId;
};