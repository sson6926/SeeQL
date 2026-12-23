import {useState} from "react";
import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {getStudentActivity} from "@services/dashboardService.js";

export const useStudentActivity = () => {
    const [year, setYear] = useState(() => new Date().getFullYear());

    const {data, isLoading, isError, isFetching} = useQuery({
        queryKey: ["dashboard", "student", "activity", year],
        queryFn: () => getStudentActivity(year),
        placeholderData: keepPreviousData
    });

    return {
        data: {activity: data, isLoading, isError, isFetching},
        filters: {year, onYearChange: setYear}
    };
};