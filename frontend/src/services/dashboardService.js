import {DASHBOARD_ENDPOINTS} from "@constants/apiEndpoints.js";
import {DASHBOARD_LIST_LIMITS} from "@constants/dashboardConstants.js";
import {getRecommendations} from "@services/aiService.js";
import {toRecommendedProblem} from "@utils/dashboard/dashboardHelpers.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

const readData = (result) => (result.status === "fulfilled" ? result.value.data.data : null);

const settleAll = async (requests) => (await Promise.allSettled(requests)).map(readData);

export const getAdminDashboardData = async () => {
    const {ADMIN} = DASHBOARD_ENDPOINTS;
    const [
        userManagementStats,
        userRoleDistribution,
        difficultyStats,
        systemContests,
        submissionTrends,
        peakHours
    ] = await settleAll([
        v1HttpClient.get(ADMIN.USER_STATS),
        v1HttpClient.get(ADMIN.ROLE_DISTRIBUTION),
        v1HttpClient.get(ADMIN.DIFFICULTY_STATS),
        v1HttpClient.get(ADMIN.CONTESTS),
        v1HttpClient.get(ADMIN.SUBMISSION_TRENDS),
        v1HttpClient.get(ADMIN.PEAK_HOURS)
    ]);

    return {userManagementStats, userRoleDistribution, difficultyStats, systemContests, submissionTrends, peakHours};
};

export const getTeacherDashboardData = async () => {
    const {TEACHER} = DASHBOARD_ENDPOINTS;
    const [
        recentProblems,
        contests,
        difficultyStats,
        submissionErrors,
        strugglingProblems,
        submissionTrends
    ] = await settleAll([
        v1HttpClient.get(TEACHER.RECENT_PROBLEMS),
        v1HttpClient.get(TEACHER.CONTESTS),
        v1HttpClient.get(TEACHER.DIFFICULTY_STATS),
        v1HttpClient.get(TEACHER.SUBMISSION_ERRORS),
        v1HttpClient.get(TEACHER.STRUGGLING_PROBLEMS),
        v1HttpClient.get(TEACHER.SUBMISSION_TRENDS)
    ]);

    return {recentProblems, contests, difficultyStats, submissionErrors, strugglingProblems, submissionTrends};
};

const getRecommendedProblems = async () => {
    const result = await getRecommendations(DASHBOARD_LIST_LIMITS.PROBLEMS).catch(() => null);
    if (result && !result.coldStart && result.items.length > 0) {
        return result.items.map(toRecommendedProblem);
    }
    const {data} = await v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.RECOMMENDATIONS);
    return data.data;
};

export const getStudentDashboardData = async () => {
    const {STUDENT} = DASHBOARD_ENDPOINTS;
    const [[streak, difficultyStats, topicProgress, upcomingContests], recommendedProblems] = await Promise.all([
        settleAll([
            v1HttpClient.get(STUDENT.STREAK),
            v1HttpClient.get(STUDENT.DIFFICULTY_PROGRESS),
            v1HttpClient.get(STUDENT.TOPIC_PROGRESS),
            v1HttpClient.get(STUDENT.UPCOMING_CONTESTS)
        ]),
        getRecommendedProblems().catch(() => null)
    ]);

    return {streak, recommendedProblems, difficultyStats, topicProgress, upcomingContests};
};

export const getStudentActivity = async (year) => {
    const {data} = await v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.ACTIVITY, {params: {year}});
    return data.data;
};

export const getStudentTopicProgress = async () => {
    const {data} = await v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.TOPIC_PROGRESS);
    return data.data;
};