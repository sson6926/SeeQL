import {Link} from "react-router-dom";
import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {CodeOutlined, VisibilityOutlined} from "@mui/icons-material";
import {getProblemDetailUrl} from "@utils/problem/problemHelpers.js";

export const SubmissionActionMenu = ({
    anchorEl,
    selectedSubmission,
    onClose,
    onViewCode,
    pathname = ""
}) => {
    if (!selectedSubmission) return null;

    const handleViewCode = () => {
        onClose?.();
        onViewCode?.(selectedSubmission);
    };

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            transformOrigin={{horizontal: "right", vertical: "top"}}
            anchorOrigin={{horizontal: "right", vertical: "bottom"}}
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 1.5,
                        minWidth: 200,
                        mt: 0.5
                    }
                }
            }}
        >
            <MenuItem onClick={handleViewCode} sx={{py: 1.25}}>
                <ListItemIcon sx={{minWidth: 32}}>
                    <CodeOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Xem bài nộp
                    </Typography>
                </ListItemText>
            </MenuItem>

            {selectedSubmission.problemId && (
                <MenuItem
                    component={Link}
                    to={getProblemDetailUrl(selectedSubmission.problemId, pathname)}
                    onClick={onClose}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <VisibilityOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Xem đề bài tập
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}
        </Menu>
    );
};
