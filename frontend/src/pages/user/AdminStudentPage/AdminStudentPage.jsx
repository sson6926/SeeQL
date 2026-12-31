import {useState} from "react";
import {Link, useParams, useSearchParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {Alert, Avatar, Box, Button, LinearProgress, Tab, Tabs, Typography} from "@mui/material";
import {ArrowBack, PersonOutlined} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {SubmissionDetailModal} from "@pages/submissions/SubmissionListPage/components/SubmissionDetailModal.jsx";
import {getAdminStudent} from "@services/userService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {AdminStudentOverview} from "./AdminStudentOverview.jsx";
import {AdminStudentHistory} from "./AdminStudentHistory.jsx";

export const AdminStudentPage = () => {
    const {id} = useParams();
    return <StudentDetail key={id} id={id} />;
};

const StudentDetail = ({id}) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const tab = searchParams.get("tab") === "submissions" ? "submissions" : "overview";
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const student = useQuery({
        queryKey: ["admin-student", id],
        queryFn: () => getAdminStudent(id)
    });
    const profile = student.data;

    useDocumentTitle(profile?.name || "Chi tiết học viên");

    const changeTab = (value) => setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        if (value === "overview") next.delete("tab");
        else next.set("tab", value);
        return next;
    });

    return (
        <Box sx={{pb: 5}}>
            <Button component={Link} to={ADMIN_PATHS.USERS} startIcon={<ArrowBack />} sx={{mb: 2, textTransform: "none"}}>
                Danh sách người dùng
            </Button>

            {student.isPending && <LinearProgress aria-label="Đang tải hồ sơ học viên" />}
            {student.isError && (
                <Alert severity="error">
                    {student.error?.response?.status === 404
                        ? "Không tìm thấy học viên."
                        : "Không tải được hồ sơ học viên."}
                </Alert>
            )}

            {profile && (
                <>
                    <Box sx={{display: "flex", alignItems: "center", gap: 2, mb: 2.5}}>
                        <Avatar
                            src={profile.avatarUrl || undefined}
                            alt={profile.name || "Học viên"}
                            sx={{width: 56, height: 56, bgcolor: "primary.main", color: "primary.contrastText"}}
                        >
                            {profile.name?.trim().charAt(0).toUpperCase() || <PersonOutlined />}
                        </Avatar>
                        <Box sx={{minWidth: 0, overflowWrap: "anywhere"}}>
                            <Typography component="h1" variant="h5" fontWeight={700}>
                                {profile.name || "Học viên"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">{profile.email}</Typography>
                            <Typography variant="caption" color="text.secondary">
                                Tham gia {formatDateTime(profile.createdAt)}
                            </Typography>
                        </Box>
                    </Box>

                    <Tabs value={tab} onChange={(_, value) => changeTab(value)} aria-label="Chi tiết học viên"
                        sx={{borderBottom: 1, borderColor: "divider", mb: 2.5}}>
                        <Tab id="student-tab-overview" aria-controls="student-panel-overview" value="overview" label="Tổng quan" />
                        <Tab id="student-tab-submissions" aria-controls="student-panel-submissions" value="submissions" label="Lịch sử nộp" />
                    </Tabs>

                    <Box key={tab} role="tabpanel" id={`student-panel-${tab}`} aria-labelledby={`student-tab-${tab}`}>
                        {tab === "overview" ? (
                            <AdminStudentOverview id={id} onSelect={setSelectedSubmission} />
                        ) : (
                            <AdminStudentHistory id={id} onSelect={setSelectedSubmission} />
                        )}
                    </Box>

                    {selectedSubmission && (
                        <SubmissionDetailModal open submission={selectedSubmission}
                            problemTitle={selectedSubmission.problemTitle}
                            onClose={() => setSelectedSubmission(null)} />
                    )}
                </>
            )}
        </Box>
    );
};
