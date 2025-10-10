
import { makeRequest } from '@/lib/makeRequest';
import type { SalaryAdvance } from '../../types/salaryAdvance';


export const getSalaryAdvance = async (salaryAdvanceId: number | null) : Promise<SalaryAdvance> => {
   return makeRequest(`/salary-advances/${salaryAdvanceId}/`)
}


export const getSalaryAdvances = async(): Promise<SalaryAdvance[]> => {
    const data = await makeRequest("/salary-advances/")
    return data
}


export const createSalaryAdvance = async (salaryAdvance: Partial<SalaryAdvance>) => {
    return makeRequest(`/salary-advances/`, {
        method: "POST",
        data: salaryAdvance,
    })
}


export const updateSalaryAdvance= async(salaryAdvance: Partial<SalaryAdvance>) => {
   return makeRequest(`/salary-advances/${salaryAdvance.id}/`, {
        method: "PATCH",
        data: salaryAdvance
   })
}


export const deleteSalaryAdvance = async(id: number | string) => {
    return makeRequest(`/salary-advances/${id}/`, {
        method: "DELETE"
   })  
}



