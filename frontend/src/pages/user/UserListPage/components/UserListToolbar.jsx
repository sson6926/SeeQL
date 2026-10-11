import {Grid} from "@mui/material";
import {Search} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {USER_ROLE_OPTIONS} from "@constants/userRoles.js";

export const UserListToolbar = ({searchTerm, onSearchChange, selectedRole, onRoleChange}) => {
    return (
        <Grid container spacing={1.5} sx={{alignItems: "center"}}>
            <Grid size={{xs: 12, sm: 7, md: 5}}>
                <FormInput
                    variant="outlined"
                    placeholder="Tìm kiếm theo họ tên, email..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
                />
            </Grid>
            <Grid size={{xs: 12, sm: 5, md: 4}}>
                <FormSelect
                    value={selectedRole}
                    onChange={(e) => onRoleChange(e.target.value)}
                    options={USER_ROLE_OPTIONS}
                />
            </Grid>
        </Grid>
    );
};
