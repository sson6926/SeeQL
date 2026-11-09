import {useMemo} from "react";
import {Box, Typography} from "@mui/material";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {StudentDashboard} from "./components/StudentDashboard.jsx";
import {TeacherDashboard} from "./components/TeacherDashboard.jsx";
import {AdminDashboard} from "./components/AdminDashboard.jsx";
import {adminMockData, studentMockData, teacherMockData} from "./mockDashboardData.js";

export const DashboardPage = () => {
    useDocumentTitle("Bảng điều khiển");

    const {activeRole} = useAuth();

    const currentRole = useMemo(() => {
        const cleanRole = activeRole ? String(activeRole).toLowerCase().replace(/^role_/, "") : "";
        if (cleanRole === "teacher") return "teacher";
        if (cleanRole === "admin") return "admin";
        return "student";
    }, [activeRole]);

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

            {currentRole === "student" && <StudentDashboard data={studentMockData} />}
            {currentRole === "teacher" && <TeacherDashboard data={teacherMockData} />}
            {currentRole === "admin" && <AdminDashboard data={adminMockData} />}
        </Box>
    );
};