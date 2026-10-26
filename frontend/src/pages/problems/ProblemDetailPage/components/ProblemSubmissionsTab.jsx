import {useState} from "react";
import {Box, CircularProgress, Typography} from "@mui/material";
import {SubmissionCardItem} from "@pages/submissions/SubmissionListPage/components/SubmissionCardItem.jsx";
import {SubmissionDetailModal} from "@pages/submissions/SubmissionListPage/components/SubmissionDetailModal.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";

export const ProblemSubmissionsTab = ({
    submissions = [],
    isLoading = false,
    canViewInternalDetails = false
}) => {
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const {user} = useAuth();

    return (
        <Box sx={{p: 2, flex: 1, display: "flex", flexDirection: "column", gap: 1.5}}>
            {isLoading ? (
                <Box sx={{py: 6, display: "flex", justifyContent: "center"}}>
                    <CircularProgress size={24} />
                </Box>
            ) : submissions.length === 0 ? (
                <Box sx={{py: 6, textAlign: "center"}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        {canViewInternalDetails ? "Chưa có học viên nào nộp bài." : "Bạn chưa có lượt nộp bài nào cho bài tập này."}
                    </Typography>
                </Box>
            ) : (
                submissions.map((sub, idx) => (
                    <SubmissionCardItem
                        key={sub.id || idx}
                        submission={sub}
                        onViewCode={setSelectedSubmission}
                        canViewInternalDetails={canViewInternalDetails}
                        currentUser={user}
                    />
                ))
            )}

            <SubmissionDetailModal
                open={Boolean(selectedSubmission)}
                onClose={() => setSelectedSubmission(null)}
                submission={selectedSubmission}
                showProblemTitle={false}
                canViewInternalDetails={canViewInternalDetails}
            />
        </Box>
    );
};
