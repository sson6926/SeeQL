import {Suspense} from "react";
import {Alert, Box, Button, Chip, CircularProgress, Stack, Typography} from "@mui/material";
import {Add, ArrowForward, DnsOutlined, ScheduleOutlined, StorageOutlined} from "@mui/icons-material";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {usePlaygroundDashboard} from "../usePlaygroundDashboard.js";
import {ActiveSessionCard} from "./ActiveSessionCard.jsx";
import {CreateSessionDialog} from "./CreateSessionDialog.jsx";
import {TemplateCardGrid} from "./TemplateCardGrid.jsx";

const DeleteConfirmDialog = lazyNamed(
    () => import("@ui/modal/DeleteConfirmDialog.jsx"),
    "DeleteConfirmDialog"
);

export const PlaygroundDashboard = ({userId}) => {
    const {
        data,
        session,
        engines,
        defaultEngine,
        selectedEngine,
        availableTemplates,
        ttl,
        isPending,
        isError,
        isBusy,
        errorMessage,
        form,
        setForm,
        isDeleteOpen,
        setIsDeleteOpen,
        getEngineLabel,
        openCreateDialog,
        closeCreateDialog,
        updateFormEngine,
        handleCreateSession,
        handleDeleteSession,
        handleOpenSession
    } = usePlaygroundDashboard(userId);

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
                        DB Playground
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Tạo database riêng và chạy SQL trực tiếp ngay trên trình duyệt.
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{mt: 1.5, flexWrap: "wrap", rowGap: 1}}>
                        <Chip
                            size="small"
                            variant="outlined"
                            icon={<StorageOutlined sx={{fontSize: 15}} />}
                            label={engines.map((item) => item.displayName).join(" · ")}
                        />
                        <Chip
                            size="small"
                            variant="outlined"
                            icon={<ScheduleOutlined sx={{fontSize: 15}} />}
                            label={`${ttl} phút`}
                        />
                        <Chip
                            size="small"
                            variant="outlined"
                            icon={<DnsOutlined sx={{fontSize: 15}} />}
                            label={`${defaultEngine.diskMb ?? 50} MB`}
                        />
                    </Stack>
                </Box>

                <Button
                    variant="contained"
                    disabled={!data || isBusy}
                    startIcon={session ? <ArrowForward /> : <Add />}
                    onClick={() => (session ? handleOpenSession() : openCreateDialog("empty"))}
                >
                    {session ? "Mở phiên hiện tại" : "Tạo Playground"}
                </Button>
            </Box>

            {isPending ? (
                <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                    <CircularProgress size={32} />
                </Box>
            ) : (
                <>
                    {(errorMessage || isError) && (
                        <Alert severity="error" sx={{mb: 3, borderRadius: 1.5}}>
                            {errorMessage || "Không thể tải danh sách phiên Playground."}
                        </Alert>
                    )}

                    {session && (
                        <ActiveSessionCard
                            session={session}
                            engineLabel={getEngineLabel(session.engine)}
                            isBusy={isBusy}
                            onOpen={handleOpenSession}
                            onRequestDelete={() => setIsDeleteOpen(true)}
                        />
                    )}

                    <Box sx={{mb: 2}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Chọn dữ liệu khởi đầu
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                            {session
                                ? "Hãy xuất dữ liệu cần giữ và xóa phiên hiện tại trước khi tạo phiên mới."
                                : `Mỗi tài khoản có một phiên. Dữ liệu tự xóa sau ${ttl} phút.`}
                        </Typography>
                    </Box>

                    <TemplateCardGrid
                        disabled={Boolean(session) || !data}
                        onSelect={openCreateDialog}
                    />
                </>
            )}

            <CreateSessionDialog
                form={form}
                engines={engines}
                selectedEngine={selectedEngine}
                availableTemplates={availableTemplates}
                ttl={ttl}
                isBusy={isBusy}
                onClose={closeCreateDialog}
                onChangeForm={setForm}
                onChangeEngine={updateFormEngine}
                onSubmit={handleCreateSession}
            />

            <Suspense fallback={null}>
                {isDeleteOpen && session && (
                    <DeleteConfirmDialog
                        open={isDeleteOpen}
                        onClose={() => setIsDeleteOpen(false)}
                        onConfirm={handleDeleteSession}
                        entityLabel="phiên Playground"
                        itemName={session.name}
                        description="Toàn bộ bảng và dữ liệu trong phiên này sẽ bị xóa vĩnh viễn và không thể khôi phục."
                        confirmText="Xóa phiên"
                    />
                )}
            </Suspense>
        </Box>
    );
};
