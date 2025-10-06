import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { fetchAllEmployeesQueryOptions, fetchCurrentEmployeesQueryOptions, fetchEmployeeQueryOptions, fetchEmployeesQueryOptions } from "../services/queryOptions/employeesQueryOptions"

export const useEmployees = (page?: number) => {
  return useSuspenseQuery(fetchEmployeesQueryOptions(page));
}

export const useAllEmployees = () => {
  return useSuspenseQuery(fetchAllEmployeesQueryOptions());
}


export const useEmployee = (employeeId: string | number) => {
  return useSuspenseQuery(fetchEmployeeQueryOptions(employeeId))
}


export const useCurrentEmployee = (options = {}) => {
    return useSuspenseQuery(fetchCurrentEmployeesQueryOptions(options = {}))
}