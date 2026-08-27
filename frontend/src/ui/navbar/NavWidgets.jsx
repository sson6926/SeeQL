import {Box} from "@mui/material";
import {Fragment} from "react";

export const NavWidgets = ({items, direction = "row", fullWidth = false, onItemClick}) => {
    return (
        <Box sx={{display: "flex", flexDirection: direction, gap: 1}}>
            {items.map(item => (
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
