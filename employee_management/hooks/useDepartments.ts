import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { fetchDepartmentQueryOptions, fetchDepartmentsQueryOptions } from "../services/queryOptions/departmentsQueryOptions"


export const useDepartment = (departmentId: number | null) => {
  return useSuspenseQuery(fetchDepartmentQueryOptions(departmentId))
}

export const useDepartments = () => {
  return useSuspenseQuery(fetchDepartmentsQueryOptions())
}
