import {useMemo, useState} from "react";
import {Alert, Box, CircularProgress, Typography} from "@mui/material";
import {useQuery} from "@tanstack/react-query";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {
    getAdminDashboardData,
    getStudentDashboardData,
    getTeacherDashboardData
} from "@services/dashboardService.js";
import {StudentDashboard} from "./components/StudentDashboard.jsx";
import {TeacherDashboard} from "./components/TeacherDashboard.jsx";
import {AdminDashboard} from "./components/AdminDashboard.jsx";

export const DashboardPage = () => {
    useDocumentTitle("Bảng điều khiển");

    const {activeRole, user} = useAuth();
    const [activityYear, setActivityYear] = useState(() => new Date().getFullYear());

    const currentRole = useMemo(() => {
        const cleanRole = activeRole ? String(activeRole).toLowerCase().replace(/^role_/, "") : "";
        if (cleanRole === "teacher") return "teacher";
        if (cleanRole === "admin") return "admin";
        return "student";
    }, [activeRole]);

    const {data, isLoading, isError} = useQuery({
        queryKey: ["dashboard", currentRole, user?.id, currentRole === "student" ? activityYear : null],
        queryFn: () => {
            if (currentRole === "admin") return getAdminDashboardData();
            if (currentRole === "teacher") return getTeacherDashboardData();
            return getStudentDashboardData(activityYear);
        },
        enabled: Boolean(user?.id)
    });

    return (
        <Box sx={{pb: 6}}>
            <Box sx={{mb: 3}}>
                <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                    Bảng điều khiển
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                    Tổng quan hoạt động và dữ liệu thống kê
                </Typography>
            </Box>

            {isLoading ? (
                <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                    <CircularProgress size={32} />
                </Box>
            ) : isError || !data ? (
                <Alert severity="error" sx={{borderRadius: 1.5}}>
                    Không thể tải dữ liệu thống kê từ máy chủ. Vui lòng thử lại sau.
                </Alert>
            ) : (
                <>
                    {currentRole === "student" && (
                        <StudentDashboard
                            data={data}
                            activityYear={activityYear}
                            onActivityYearChange={setActivityYear}
                        />
                    )}
                    {currentRole === "teacher" && <TeacherDashboard data={data} />}
                    {currentRole === "admin" && <AdminDashboard data={data} />}
                </>
            )}
        </Box>
    );
};