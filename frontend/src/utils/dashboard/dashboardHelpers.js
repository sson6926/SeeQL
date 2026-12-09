export const toRecommendedProblem = (item) => ({
    id: item.problemId,
    slug: item.slug,
    title: item.title,
    difficulty: item.difficulty,
    topic: item.topics[0] || "",
    reason: item.reason,
    reasonDetail: item.reasonDetail
});

export const toPercent = (value, total) => (total > 0 ? Math.round((value / total) * 100) : 0);

export const summarizeTrend = (items) => {
    const total = items.reduce((sum, item) => sum + item.submissions, 0);
    const accepted = items.reduce((sum, item) => sum + item.accepted, 0);
    const errors = items.reduce((sum, item) => sum + item.errorCount, 0);
    return {total, accepted, errors, passRate: toPercent(accepted, total)};
};

export const buildTrendChartItems = (items, range) => items.map((item) => {
    const label = item[range.labelField];
    const sublabel = item[range.sublabelField];
    return {
        key: sublabel,
        label,
        sublabel,
        total: item.submissions,
        part: item.accepted,
        tooltip: `${label} ${sublabel}: ${item.submissions} lượt, ${item.accepted} đạt, ${item.errorCount} lỗi`
    };
});

export const buildPeakHourItems = (peakHours, labelStep) => peakHours.map((item, index) => ({
    key: item.hour,
    label: index % labelStep === 0 ? `${Number(item.hour.slice(0, 2))}h` : "",
    total: item.submissions,
    tooltip: `${item.hour}: ${item.submissions} lượt nộp`
}));

export const findPeakHour = (peakHours) => peakHours.reduce(
    (best, item) => (item.submissions > best.submissions ? item : best),
    peakHours[0]
);

const getTopicStage = (topic) => {
    if (topic.solved > 0 && topic.solved < topic.total) return 0;
    if (topic.solved < topic.total) return 1;
    return 2;
};

export const selectFocusTopics = (topics, limit) => [...topics]
    .sort((a, b) => getTopicStage(a) - getTopicStage(b)
        || toPercent(b.solved, b.total) - toPercent(a.solved, a.total)
        || b.total - a.total)
    .slice(0, limit);

export const buildTopicProgressMap = (topics) => new Map(topics.map((topic) => [topic.id, topic]));

export const buildYearOptions = (count) => {
    const currentYear = new Date().getFullYear();
    return Array.from({length: count}, (_, index) => currentYear - index);
};

export const summarizeDifficulty = (difficultyStats, levels) => {
    const solved = levels.reduce((sum, level) => sum + difficultyStats[level.key].solved, 0);
    const total = levels.reduce((sum, level) => sum + difficultyStats[level.key].total, 0);
    return {solved, total, percentage: toPercent(solved, total)};
};