import {useMemo} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Alert, Box, Button, CircularProgress, Grid, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {ArrowForward, RefreshOutlined, StorageOutlined} from "@mui/icons-material";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {resolvePlaygroundSidebarSections} from "../playgroundSidebar.js";
import {QuotaUsageCard} from "../PlaygroundPage/components/QuotaUsageCard.jsx";
import {EngineUsageBreakdown} from "./components/EngineUsageBreakdown.jsx";
import {MonthlyUsageChart} from "./components/MonthlyUsageChart.jsx";
import {UsagePolicyCard} from "./components/UsagePolicyCard.jsx";
import {UsageSessionHistoryTable} from "./components/UsageSessionHistoryTable.jsx";
import {UsageSummaryStats} from "./components/UsageSummaryStats.jsx";
import {usePlaygroundUsage} from "./usePlaygroundUsage.js";

export const PlaygroundUsagePage = () => {
    useDocumentTitle("Mức sử dụng Playground");
    const {activeRole, user} = useAuth();
    const sidebarSections = useMemo(() => resolvePlaygroundSidebarSections(activeRole), [activeRole]);

    const {
        usage,
        quota,
        activeSession,
        engines,
        historyItems,
        historyTotal,
        page,
        pageSize,
        setPage,
        engineFilter,
        statusFilter,
        handleEngineFilterChange,
        handleStatusFilterChange,
        isUsagePending,
        isUsageError,
        isUsageFetching,
        isHistoryPending,
        isHistoryError,
        getEngineName,
        getDatasetName,
        handleRefresh
    } = usePlaygroundUsage(user?.id);

    const primaryActionTo = activeSession ? PLAYGROUND_PATHS.DETAIL(activeSession.id) : PLAYGROUND_PATHS.ROOT;
    const primaryActionLabel = activeSession ? "Mở phiên đang chạy" : "Mở DB Playground";

    return (
        <SidebarLayout sidebarSections={sidebarSections} navbarConfig={WORKSPACE_NAVBAR_CONFIG}>
            <Box sx={{pb: 6}}>
                <Stack
                    direction={{xs: "column", sm: "row"}}
                    spacing={2}
                    sx={{
                        mb: 3,
                        alignItems: {xs: "flex-start", sm: "center"},
                        justifyContent: "space-between"
                    }}
                >
                    <Box>
                        <Typography variant="h5" sx={{fontWeight: 800, letterSpacing: "-0.02em"}}>
                            Mức sử dụng Playground
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                            Theo dõi hạn mức thời gian tháng, xu hướng thực hành và lịch sử các phiên database của bạn.
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} sx={{alignItems: "center", flexShrink: 0}}>
                        <Tooltip title="Làm mới dữ liệu">
                            <span>
                                <IconButton
                                    size="small"
                                    onClick={handleRefresh}
                                    disabled={isUsageFetching}
                                    sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5}}
                                >
                                    <RefreshOutlined sx={{fontSize: 18}} />
                                </IconButton>
                            </span>
                        </Tooltip>
                        <Button
                            component={RouterLink}
                            to={primaryActionTo}
                            variant="contained"
                            size="small"
                            startIcon={<StorageOutlined sx={{fontSize: 17}} />}
                            endIcon={<ArrowForward sx={{fontSize: 15}} />}
                            sx={{textTransform: "none", fontWeight: 600}}
                        >
                            {primaryActionLabel}
                        </Button>
                    </Stack>
                </Stack>

                {isUsagePending && !usage ? (
                    <Box sx={{py: 10, display: "flex", justifyContent: "center"}}>
                        <CircularProgress size={32} />
                    </Box>
                ) : (
                    <Stack spacing={3}>
                        {isUsageError && (
                            <Alert severity="error" sx={{borderRadius: 1.5}}>
                                Không thể tải thống kê mức sử dụng Playground. Vui lòng thử lại sau.
                            </Alert>
                        )}

                        <QuotaUsageCard quota={quota} session={activeSession} />

                        <UsageSummaryStats
                            currentMonth={usage?.currentMonth}
                            allTime={usage?.allTime}
                        />

                        <Grid container spacing={2.5}>
                            <Grid size={{xs: 12, lg: 7}}>
                                <MonthlyUsageChart
                                    monthlyTrend={usage?.monthlyTrend || []}
                                    currentPeriodYm={quota?.periodYm}
                                    quota={quota}
                                />
                            </Grid>
                            <Grid size={{xs: 12, lg: 5}}>
                                <EngineUsageBreakdown
                                    currentBreakdown={usage?.engineBreakdown || []}
                                    allTimeBreakdown={usage?.allTimeEngineBreakdown || []}
                                    getEngineName={getEngineName}
                                />
                            </Grid>
                        </Grid>

                        <UsagePolicyCard quota={quota} />

                        <UsageSessionHistoryTable
                            items={historyItems}
                            total={historyTotal}
                            page={page}
                            pageSize={pageSize}
                            onPageChange={setPage}
                            engines={engines}
                            engineFilter={engineFilter}
                            statusFilter={statusFilter}
                            onEngineFilterChange={handleEngineFilterChange}
                            onStatusFilterChange={handleStatusFilterChange}
                            isPending={isHistoryPending}
                            isError={isHistoryError}
                            getEngineName={getEngineName}
                            getDatasetName={getDatasetName}
                            activeSessionId={activeSession?.id}
                        />
                    </Stack>
                )}
            </Box>
        </SidebarLayout>
    );
};
