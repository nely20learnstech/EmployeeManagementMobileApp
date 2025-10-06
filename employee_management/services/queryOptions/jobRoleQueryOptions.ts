import { queryOptions } from "@tanstack/react-query"
import { getJobRole, getJobRoles } from "../api/jobRoles"



export const fetchJobRoleQueryOptions = (jobRoleId: number) => {
  return (
    queryOptions({
        queryKey: ['job-role', jobRoleId],
        queryFn: () => getJobRole(jobRoleId),
        enabled: !!jobRoleId // Fetch only when jobRoleId is not null.
    })
  )
}

export const fetchJobRolesQueryOptions = () => 
    queryOptions({
        queryKey: ['job-roles'],
        queryFn: getJobRoles,
    })


