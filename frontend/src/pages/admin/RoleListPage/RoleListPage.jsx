import {lazy, Suspense, useMemo} from "react";
import {
    Box,
    Button,
    Card,
    Typography
} from "@mui/material";
import {Grid} from "@mui/material";
import {Add, Search, SecurityOutlined} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {getRoleTagProps} from "@utils/user/userHelpers.js";
import {useRoleList} from "./useRoleList.js";

const CreateRoleDialog = lazy(() => import("@ui/modal/CreateRoleDialog.jsx"));

export const RoleListPage = () => {
    const {
        createRoleDialog,
        searchTerm,
        setSearchTerm,
        orderBy,
        order,
        page,
        rowsPerPage,
        roles,
        totalCount,
        isLoading,
        isCreating,
        handleCreateRole,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage
    } = useRoleList();

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Tên vai trò",
            minWidth: 200,
            render: (role) => {
                const tagProps = getRoleTagProps(role.name);
                return (
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <TagBadge color={tagProps.color} size="small">
                            {tagProps.label}
                        </TagBadge>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.secondary"}}>
                            ({role.name})
                        </Typography>
                    </Box>
                );
            }
        },
        {
            id: "description",
            label: "Mô tả vai trò",
            minWidth: 280,
            sortable: false,
            render: (role) => {
                const tagProps = getRoleTagProps(role.name);
                return (
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Vai trò {tagProps.label} trong hệ thống SeeQL
                    </Typography>
                );
            }
        }
    ], []);

    const renderRoleCard = (role) => {
        const tagProps = getRoleTagProps(role.name);

        return (
            <Card
                elevation={0}
                sx={{
                    p: 2,
                    height: "100%",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, mb: 1.5}}>
                    <SecurityOutlined sx={{color: "primary.main", fontSize: 20}} />
                    <TagBadge color={tagProps.color} size="small">
                        {tagProps.label}
                    </TagBadge>
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                        {role.name}
                    </Typography>
                </Box>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 1}}>
                    Vai trò {tagProps.label} trong hệ thống SeeQL
                </Typography>
            </Card>
        );
    };

    const toolbarActions = (
        <Grid container spacing={1.5} sx={{alignItems: "center"}}>
            <Grid size={{xs: 12, sm: 8, md: 6}}>
                <FormInput
                    variant="outlined"
                    placeholder="Tìm kiếm vai trò..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
                />
            </Grid>
        </Grid>
    );

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", md: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Quản lý vai trò
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Danh sách các nhóm quyền và vai trò truy cập trong hệ thống.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    size="small"
                    startIcon={<Add sx={{fontSize: 18}} />}
                    onClick={() => createRoleDialog.openDialog()}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        boxShadow: "none",
                        fontSize: "0.8125rem",
                        px: 2,
                        py: 0.75
                    }}
                >
                    Thêm vai trò
                </Button>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={roles}
                keyExtractor={(item) => item.id}
                orderBy={orderBy}
                order={order}
                onRequestSort={handleRequestSort}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                emptyMessage={isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy vai trò nào phù hợp."}
                hasActions={false}
                renderMobileCard={renderRoleCard}
                mobileBreakpoint="md"
                cardBorderRadius={1}
                toolbarActions={toolbarActions}
            />

            <Suspense fallback={null}>
                {createRoleDialog.isOpen && (
                    <CreateRoleDialog
                        open={createRoleDialog.isOpen}
                        onClose={createRoleDialog.closeDialog}
                        onConfirm={handleCreateRole}
                        loading={isCreating}
                    />
                )}
            </Suspense>
        </Box>
    );
};
