import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { fetchJobRoleQueryOptions, fetchJobRolesQueryOptions } from "../services/queryOptions/jobRoleQueryOptions"


export const useJobRoles = () => {
  return useSuspenseQuery(fetchJobRolesQueryOptions())
}

export const useJobRole = (jobRoleId: number) => {
    return useQuery(fetchJobRoleQueryOptions(jobRoleId))
}
