import {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {getStudentActivity} from "@services/dashboardService.js";
import {getAdminStudentActivity} from "@services/userService.js";

export const useStudentActivity = (studentId = null) => {
    const [year, setYear] = useState(() => new Date().getFullYear());

    const {data, isLoading, isError, isFetching} = useQuery({
        queryKey: ["student-activity", studentId, year],
        queryFn: () => studentId === null ? getStudentActivity(year) : getAdminStudentActivity(studentId, year),
        placeholderData: (previous, query) => query?.queryKey[1] === studentId ? previous : undefined
    });

    return {
        data: {activity: data, isLoading, isError, isFetching},
        filters: {year, onYearChange: setYear}
    };
};
