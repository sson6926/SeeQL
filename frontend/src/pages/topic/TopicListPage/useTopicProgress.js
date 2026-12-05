import {useMemo} from "react";
import {useQuery} from "@tanstack/react-query";
import {getStudentTopicProgress} from "@services/dashboardService.js";
import {buildTopicProgressMap} from "@utils/dashboard/dashboardHelpers.js";

export const useTopicProgress = (isEnabled) => {
    const {data, isError} = useQuery({
        queryKey: ["dashboard", "student", "topicProgress"],
        queryFn: getStudentTopicProgress,
        enabled: isEnabled
    });

    const progressById = useMemo(() => (data ? buildTopicProgressMap(data) : null), [data]);

    return {progressById, isError};
};