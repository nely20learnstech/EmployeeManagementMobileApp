
import { makeRequest } from "@/lib/makeRequest";
import type { JobRole } from "../../types/jobRole";

export const getJobRoles = async () : Promise<JobRole[]> => {
    const data = await makeRequest(`/job-roles/`)
    return data
}

export const getJobRole = async (jobRoleId: number) => {
    return makeRequest(`/job-roles/${jobRoleId}/`)
}

export const createJobRole = async (jobRoles: Partial<JobRole>) => {
    return makeRequest(`/job-roles/`, {
        method: "POST",
        data: jobRoles,
    })
}


export const updateJobRole= async(jobRoles: Partial<JobRole>) => {
   return makeRequest(`/job-roles/${jobRoles.id}/`, {
        method: "PATCH",
        data: jobRoles
   })
}


export const deleteJobRole = async(id: number | string) => {
    return makeRequest(`/job-roles/${id}/`, {
        method: "DELETE"
   })  
}