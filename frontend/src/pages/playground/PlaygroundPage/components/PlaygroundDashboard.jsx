import {Suspense} from "react";
import {Alert, Box, CircularProgress, Typography} from "@mui/material";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {usePlaygroundDashboard} from "../usePlaygroundDashboard.js";
import {ActiveSessionCard} from "./ActiveSessionCard.jsx";
import {CreateSessionDialog} from "./CreateSessionDialog.jsx";
import {PlaygroundHeroBanner} from "./PlaygroundHeroBanner.jsx";
import {QuotaUsageCard} from "./QuotaUsageCard.jsx";
import {TemplateCardGrid} from "./TemplateCardGrid.jsx";

const DeleteConfirmDialog = lazyNamed(
    () => import("@ui/modal/DeleteConfirmDialog.jsx"),
    "DeleteConfirmDialog"
);

export const PlaygroundDashboard = ({userId}) => {
    const {
        data,
        config,
        quota,
        isQuotaExhausted,
        session,
        engines,
        defaultEngine,
        selectedEngine,
        templates,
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
            <PlaygroundHeroBanner
                engines={engines}
                defaultEngine={defaultEngine}
                ttl={ttl}
                session={session}
                disabled={!data || (!session && (!config || !templates.length || isQuotaExhausted)) || isBusy}
                onAction={() => (session ? handleOpenSession() : openCreateDialog())}
            />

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

                    <QuotaUsageCard quota={quota} session={session} compact />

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
                        templates={templates}
                        disabled={Boolean(session) || !data || !config || isQuotaExhausted}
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
