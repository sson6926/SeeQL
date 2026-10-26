import {Box, Drawer,} from "@mui/material";
import {NavLinks} from "@ui/navbar/sub-components/NavLinks.jsx";
import {NavWidgets} from "@ui/navbar/sub-components/NavWidgets.jsx";

export const MobileDrawer = ({open, onClose, items}) => {
    return (
        <Drawer
            open={open}
            onClose={onClose}
            slotProps={{paper: {sx: {backgroundColor: "background.paper", backgroundImage: "none"}}}}
        >
            <Box sx={{width: 300, p: 2}}>
                {items.map((group, index) => {
                    const itemKey = `${group.type}-${index}`;

                    if (group.type === "links") {
                        return (
                            <NavLinks key={itemKey} items={group.items} direction="column" gap={0} onItemClick={onClose}/>
                        );
                    }

                    if (group.type === "widgets") {
                        return (
                            <Box key={itemKey} sx={{px: 2, pt: 1}}>
                                <NavWidgets items={group.items} direction="column" isMobile={true} fullWidth onItemClick={onClose}/>
                            </Box>
                        );
                    }

                    if (group.type === "br") {
                        return <br key={itemKey}/>;
                    }

                    return null;
                })}
            </Box>
        </Drawer>
    );
};
