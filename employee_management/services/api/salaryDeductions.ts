import { makeRequest } from "@/lib/makeRequest";

import type { SalaryDeduction } from '../../types/salaryDeduction';


export const getSalaryDeduction = async (workplaceId: number | null) : Promise<SalaryDeduction> => {
   return makeRequest(`/salary-deductions/${workplaceId}/`)
}


export const getSalaryDeductions = async(): Promise<SalaryDeduction[]> => {
    const data = await makeRequest("/salary-deductions/")
    return data
}


export const createSalaryDeduction = async (salaryDeduction: Partial<SalaryDeduction>) => {
    return makeRequest(`/salary-deductions/`, {
        method: "POST",
        data: salaryDeduction,
    })
}


export const updateSalaryDeduction= async(salaryDeduction: Partial<SalaryDeduction>) => {
   return makeRequest(`/salary-deductions/${salaryDeduction.id}/`, {
        method: "PATCH",
        data: salaryDeduction
   })
}


export const deleteSalaryDeduction = async(id: number | string) => {
    return makeRequest(`/salary-deductions/${id}/`, {
        method: "DELETE"
   })  
}



