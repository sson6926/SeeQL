import {Box} from "@mui/material";
import {Fragment} from "react";

export const NavWidgets = ({items, direction = "row", isMobile = false, fullWidth = false, onItemClick}) => {
    const isDrawer = direction === "column";

    const filteredItems = items.filter(item => {
        if (!isMobile) {
            return !isDrawer;
        }

        const visibility = item.mobileDisplay ?? "navbar";

        if (visibility === "navbar") {
            return !isDrawer;
        }
        if (visibility === "drawer") {
            return isDrawer;
        }
        if (visibility === "both") {
            return true;
        }
        if (visibility === "hidden") {
            return false;
        }
        return !isDrawer;
    });

    if (filteredItems.length === 0) return null;

    return (
        <Box sx={{display: "flex", flexDirection: direction, alignItems: "center", gap: 1.5}}>
            {filteredItems.map(item => (
                <Fragment key={item.key}>
                    {item.render({
                        fullWidth,
                        onClick: onItemClick,
                        size: "small",
                    })}
                </Fragment>
            ))}
        </Box>
    );
};
