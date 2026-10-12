import {Link} from "react-router-dom";
import {Divider, ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {ArchiveOutlined, CheckCircleOutlined, DeleteOutlined, DraftsOutlined, EditOutlined, VisibilityOutlined} from "@mui/icons-material";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {getProblemDetailUrl, getProblemEditUrl} from "@utils/problem/problemHelpers.js";

export const ProblemActionMenu = ({menu, pathname, permissions = {}, onChangeStatus, onDeleteClick}) => {
    const {anchorEl, selectedProblem, onClose} = menu || {};
    if (!selectedProblem) return null;

    const {canEdit, canDelete} = permissions;

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 190, mt: 0.5}}}}
        >
            <MenuItem
                component={Link}
                to={getProblemDetailUrl(selectedProblem.slug || selectedProblem.id, pathname)}
                onClick={onClose}
                sx={{py: 1.25}}
            >
                <ListItemIcon sx={{minWidth: 32}}>
                    <VisibilityOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Xem chi tiết
                    </Typography>
                </ListItemText>
            </MenuItem>

            {canEdit?.(selectedProblem) && (
                <MenuItem
                    component={Link}
                    to={getProblemEditUrl(selectedProblem.id, pathname)}
                    onClick={onClose}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <EditOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Chỉnh sửa
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}

            {canEdit?.(selectedProblem) && (
                <>
                    <Divider sx={{my: 0.5}} />
                    {selectedProblem.status !== PROBLEM_STATUS.PUBLISHED && (
                        <MenuItem
                            onClick={() => {
                                const target = selectedProblem;
                                onClose();
                                onChangeStatus?.(target, PROBLEM_STATUS.PUBLISHED);
                            }}
                            sx={{py: 1.25}}
                        >
                            <ListItemIcon sx={{minWidth: 32, color: "success.main"}}>
                                <CheckCircleOutlined sx={{fontSize: 20}} />
                            </ListItemIcon>
                            <ListItemText>
                                <Typography variant="body2" sx={{fontWeight: 500}}>
                                    Xuất bản bài tập
                                </Typography>
                            </ListItemText>
                        </MenuItem>
                    )}

                    {selectedProblem.status !== PROBLEM_STATUS.DRAFT && (
                        <MenuItem
                            onClick={() => {
                                const target = selectedProblem;
                                onClose();
                                onChangeStatus?.(target, PROBLEM_STATUS.DRAFT);
                            }}
                            sx={{py: 1.25}}
                        >
                            <ListItemIcon sx={{minWidth: 32, color: "warning.main"}}>
                                <DraftsOutlined sx={{fontSize: 20}} />
                            </ListItemIcon>
                            <ListItemText>
                                <Typography variant="body2" sx={{fontWeight: 500}}>
                                    Chuyển về bản nháp
                                </Typography>
                            </ListItemText>
                        </MenuItem>
                    )}

                    {selectedProblem.status !== PROBLEM_STATUS.ARCHIVED && (
                        <MenuItem
                            onClick={() => {
                                const target = selectedProblem;
                                onClose();
                                onChangeStatus?.(target, PROBLEM_STATUS.ARCHIVED);
                            }}
                            sx={{py: 1.25}}
                        >
                            <ListItemIcon sx={{minWidth: 32, color: "text.secondary"}}>
                                <ArchiveOutlined sx={{fontSize: 20}} />
                            </ListItemIcon>
                            <ListItemText>
                                <Typography variant="body2" sx={{fontWeight: 500}}>
                                    Lưu trữ bài tập
                                </Typography>
                            </ListItemText>
                        </MenuItem>
                    )}
                </>
            )}

            {canDelete?.(selectedProblem) && (
                <>
                    <Divider sx={{my: 0.5}} />
                    <MenuItem
                        onClick={() => {
                            const target = selectedProblem;
                            onClose();
                            onDeleteClick(target);
                        }}
                        sx={{py: 1.25, color: "error.main"}}
                    >
                        <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                            <DeleteOutlined sx={{fontSize: 20}} />
                        </ListItemIcon>
                        <ListItemText>
                            <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                                Xóa bài tập
                            </Typography>
                        </ListItemText>
                    </MenuItem>
                </>
            )}
        </Menu>
    );
};
