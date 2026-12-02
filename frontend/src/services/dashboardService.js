import {DASHBOARD_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

const unwrap = (res) => res?.data?.data ?? res?.data ?? null;

export const getAdminDashboardData = async () => {
    const [
        userStatsRes,
        roleDistRes,
        difficultyRes,
        contestsRes,
        trendsRes,
        peakHoursRes
    ] = await Promise.all([
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.USER_STATS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.ROLE_DISTRIBUTION),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.DIFFICULTY_STATS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.CONTESTS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.SUBMISSION_TRENDS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.ADMIN.PEAK_HOURS)
    ]);

    return {
        userManagementStats: unwrap(userStatsRes) || {totalUsers: 0, newThisWeek: 0, activeLearners: 0, contestParticipants: 0},
        userRoleDistribution: unwrap(roleDistRes) || [],
        difficultyStats: unwrap(difficultyRes) || {easy: {solved: 0, total: 0, percentage: 0}, medium: {solved: 0, total: 0, percentage: 0}, hard: {solved: 0, total: 0, percentage: 0}},
        systemContests: unwrap(contestsRes) || [],
        submissionTrends: unwrap(trendsRes) || {last7Days: [], last4Weeks: []},
        peakHours: unwrap(peakHoursRes) || []
    };
};

export const getTeacherDashboardData = async () => {
    const [
        recentProblemsRes,
        contestsRes,
        difficultyRes,
        errorsRes,
        strugglingRes,
        trendsRes
    ] = await Promise.all([
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.RECENT_PROBLEMS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.CONTESTS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.DIFFICULTY_STATS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.SUBMISSION_ERRORS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.STRUGGLING_PROBLEMS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.TEACHER.SUBMISSION_TRENDS)
    ]);

    return {
        recentProblems: unwrap(recentProblemsRes) || [],
        contests: unwrap(contestsRes) || [],
        difficultyStats: unwrap(difficultyRes) || {easy: {solved: 0, total: 0, percentage: 0}, medium: {solved: 0, total: 0, percentage: 0}, hard: {solved: 0, total: 0, percentage: 0}},
        submissionErrors: unwrap(errorsRes) || [],
        strugglingProblems: unwrap(strugglingRes) || [],
        submissionTrends: unwrap(trendsRes) || {last7Days: [], last4Weeks: []}
    };
};

export const getStudentDashboardData = async (year = new Date().getFullYear()) => {
    const [
        streakRes,
        recommendationsRes,
        difficultyRes,
        topicRes,
        contestsRes,
        activityRes
    ] = await Promise.all([
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.STREAK),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.RECOMMENDATIONS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.DIFFICULTY_PROGRESS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.TOPIC_PROGRESS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.UPCOMING_CONTESTS),
        v1HttpClient.get(DASHBOARD_ENDPOINTS.STUDENT.ACTIVITY, {params: {year}})
    ]);

    const activity = unwrap(activityRes);

    return {
        streak: unwrap(streakRes) || {currentStreak: 0, longestStreak: 0, totalSolved: 0, weekDays: []},
        recommendedProblems: unwrap(recommendationsRes) || [],
        difficultyStats: unwrap(difficultyRes) || {easy: {solved: 0, total: 0, percentage: 0}, medium: {solved: 0, total: 0, percentage: 0}, hard: {solved: 0, total: 0, percentage: 0}},
        topicProgress: unwrap(topicRes) || [],
        upcomingContests: unwrap(contestsRes) || [],
        heatmapWeeks: activity?.heatmapWeeks || []
    };
};
