import {Box, Link as MuiLink} from "@mui/material";
import {Link as RouterLink, useLocation, useNavigate} from "react-router-dom";
import {useScrollObserver} from "@hooks/useScrollObserver.js";
import {useThemeMode} from "@hooks/useThemeMode.js";
import {SCROLL_OFFSET} from "@constants/scroll.config.js";

export const NavLinks = ({items, direction = "row", gap = 4, offset = SCROLL_OFFSET, onItemClick}) => {
    const location = useLocation();
    const navigate = useNavigate();

    const {isDarkMode} = useThemeMode();

    const sectionIds = items.map(item => item.href.split("#")[1]).filter(Boolean);

    const activeSection = useScrollObserver(sectionIds, offset);

    const handleClick = (e, item) => {
        const [path, hash] = item.href.split("#");

        if (hash) {
            e.preventDefault();

            if (path && location.pathname !== path) navigate(path + "#" + hash);

            setTimeout(() => {
                const el = document.getElementById(hash);
                if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({top: y, behavior: "smooth",});
                }
            }, 0);
        }

        onItemClick?.();
    };

    return (
        <Box sx={{display: "flex", flexDirection: direction, gap, fontSize: 14,}}>
            {items.map(item => {
                const [path, hash] = item.href.split("#");

                const isRouteMatch = path && location.pathname === path;

                const isSectionMatch = hash && activeSection === hash;

                const isActive = hash ? isSectionMatch : isRouteMatch;

                return (
                    <MuiLink
                        key={item.href}
                        component={RouterLink}
                        to={item.href}
                        underline="none"
                        onClick={(e) => handleClick(e, item)}
                        sx={{
                            px: direction === "column" ? 2 : 0,
                            py: direction === "column" ? 1.5 : 0,
                            color: isActive ? isDarkMode? "white" : "primary.main" : "text.primary",
                            fontWeight: isActive ? 700 : 400,
                            transition: "color .2s ease",
                            cursor: "pointer",
                            "&:hover": {color: "primary.main"},
                        }}
                    >
                        {item.label}
                    </MuiLink>
                );
            })}
        </Box>
    );
};