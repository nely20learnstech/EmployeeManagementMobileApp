import { queryOptions } from "@tanstack/react-query";
import { getDepartment, getDepartments } from "../api/departments";

export const fetchDepartmentQueryOptions = (departmentId : number | null) => 
    queryOptions({
        queryKey: ['department', departmentId],
        queryFn: () => getDepartment(departmentId),
        enabled: !!departmentId, // Only fetch if departmentId is not null
    })


export const fetchDepartmentsQueryOptions = () => 
    queryOptions({
        queryKey: ['departments'],
        queryFn: getDepartments,
    })


