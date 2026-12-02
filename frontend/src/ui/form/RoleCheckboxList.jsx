import {Box, Checkbox, FormControlLabel, FormGroup, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ROLE_CONFIG_MAP} from "@constants/userRoles.js";

const getRoleTagProps = (roleName) => {
    const upperName = (roleName || "").toUpperCase();
    return ROLE_CONFIG_MAP[upperName] || {label: roleName || "Unknown", color: "neutral"};
};

export const RoleCheckboxList = ({
    availableRoles = [],
    selectedRoleIds = [],
    onChange,
    maxHeight = 200,
    sx = {}
}) => {
    const roles = Array.isArray(availableRoles) ? availableRoles : [];
    const isScrollable = roles.length > 5;

    const handleToggle = (roleId) => {
        const nextIds = selectedRoleIds.includes(roleId)
            ? selectedRoleIds.filter((id) => id !== roleId)
            : [...selectedRoleIds, roleId];
        onChange?.(nextIds);
    };

    return (
        <Box
            sx={{
                maxHeight: isScrollable ? maxHeight : "none",
                overflowY: isScrollable ? "auto" : "visible",
                pr: isScrollable ? 0.5 : 0,
                ...sx
            }}
        >
            <FormGroup sx={{gap: 0.5}}>
                {roles.map((role) => {
                    const tagProps = getRoleTagProps(role.name);
                    const isChecked = selectedRoleIds.includes(role.id);

                    return (
                        <FormControlLabel
                            key={role.id}
                            control={
                                <Checkbox
                                    checked={isChecked}
                                    onChange={() => handleToggle(role.id)}
                                    size="small"
                                />
                            }
                            label={
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                                    <TagBadge color={tagProps.color} size="small">
                                        {tagProps.label}
                                    </TagBadge>
                                    <Typography variant="caption" color="text.secondary">
                                        ({role.name})
                                    </Typography>
                                </Box>
                            }
                            sx={{
                                m: 0,
                                px: 1,
                                py: 0.5,
                                borderRadius: 1,
                                "&:hover": {backgroundColor: "action.hover"}
                            }}
                        />
                    );
                })}
            </FormGroup>
        </Box>
    );
};
