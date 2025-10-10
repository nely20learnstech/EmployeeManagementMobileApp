
import type { FileMetadata } from '@/types/fileMetadata';
import type { Payroll } from '../../types/payroll';
import type { UpdatePayrollPayload } from '@/types/payrollFomValues';
import { makeRequest } from '@/lib/makeRequest';


  

export const getPayroll = async (payrollId: number | string) : Promise<Payroll> => {
   return makeRequest(`/payrolls/${payrollId}/`)
}


export const getEmployeePayrolls = async (employeeId: string) : Promise<Payroll[]> => {
    return makeRequest(`/payrolls/?employee=${employeeId}`)
}


export const getPayrolls = async(): Promise<Payroll[]> => {
    const data = await makeRequest("/payrolls/")
    console.log("data", data)
    return data

}


export const createPayroll = async (payroll: Partial<Payroll>) => {
    return makeRequest(`/payrolls/`, {
        method: "POST",
        data: payroll,
    })
}


export const updatePayroll= async(payroll: UpdatePayrollPayload) => {
   return makeRequest(`/payrolls/${payroll.payroll_id}/`, {
        method: "PATCH",
        data: payroll
   })
}


export const deletePayroll = async(id: number | string) => {
    return makeRequest(`/payrolls/${id}/`, {
        method: "DELETE"
   })  
}


export const getPayslip = async(payrollId: number | string ) : Promise<FileMetadata> => {
    return makeRequest(`/payrolls/${payrollId}/download`)
}

