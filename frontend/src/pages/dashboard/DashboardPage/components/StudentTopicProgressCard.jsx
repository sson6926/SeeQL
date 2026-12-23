import {Box} from "@mui/material";
import {CategoryOutlined} from "@mui/icons-material";
import {STUDENT_PATHS} from "@constants/routePaths.js";
import {DASHBOARD_LIST_LIMITS, DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {ProgressRow} from "@ui/progress/ProgressRow.jsx";
import {selectFocusTopics, toPercent} from "@utils/dashboard/dashboardHelpers.js";

export const StudentTopicProgressCard = ({topicProgress}) => {
    const focusTopics = topicProgress ? selectFocusTopics(topicProgress, DASHBOARD_LIST_LIMITS.TOPICS) : [];

    return (
        <DashboardCard
            icon={<CategoryOutlined sx={{color: "primary.main", fontSize: 22}} />}
            title="Tiến độ theo chủ đề"
            viewAllPath={STUDENT_PATHS.TOPICS}
        >
            {!topicProgress && <CardEmptyState isError />}
            {topicProgress?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_TOPICS} />}
            <Box sx={{flex: 1, display: "grid", gridTemplateColumns: {xs: "1fr", md: "1fr 1fr"}, alignContent: "space-around", columnGap: 3, rowGap: 2}}>
                {focusTopics.map((topic) => {
                    const percent = toPercent(topic.solved, topic.total);
                    return (
                        <ProgressRow
                            key={topic.id}
                            label={topic.title}
                            valueText={`${topic.solved}/${topic.total} bài (${percent}%)`}
                            percent={percent}
                        />
                    );
                })}
            </Box>
        </DashboardCard>
    );
};