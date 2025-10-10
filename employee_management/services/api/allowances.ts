

import { makeRequest } from '@/lib/makeRequest';
import type { Allowance, AllowanceType } from '../../types/allowance';


export const getAllowance = async (allowanceId: number) : Promise<Allowance> => {
   return makeRequest(`/allowances/${allowanceId}/`)
}


export const getAllowances = async(): Promise<Allowance[]> => {
    const data = await makeRequest("/allowances/")
    return data
}


export const createAllowance = async (allowance: Partial<Allowance>) => {
    return makeRequest(`/allowances/`, {
        method: "POST",
        data: allowance,
    })
}


export const updateAllowance= async(allowance: Partial<Allowance>) => {
   return makeRequest(`/allowances/${allowance.id}/`, {
        method: "PATCH",
        data: allowance
   })
}


export const deleteAllowance = async(id: number | string) => {
    return makeRequest(`/allowances/${id}/`, {
        method: "DELETE"
   })  
}



// Allowance Type / Type d'idemnité

export const getAllowanceType = async (allowanceTypeId: number | string) : Promise<AllowanceType> => {
    return makeRequest(`/allowance-types/${allowanceTypeId}/`)
 }
 
 
 export const getAllowanceTypes = async(): Promise<AllowanceType[]> => {
     const data = await makeRequest("/allowance-types/")
     return data
 }
 
 
 export const createAllowanceType = async (allowanceType: Partial<AllowanceType>) => {
     return makeRequest(`/allowance-types/`, {
         method: "POST",
         data: allowanceType,
     })
 }
 
 
 export const updateAllowanceType = async(allowanceType: Partial<AllowanceType>) => {
    return makeRequest(`/allowance-types/${allowanceType.id}/`, {
         method: "PATCH",
         data: allowanceType
    })
 }
 
 
 export const deleteAllowanceType = async(id: number | string) => {
     return makeRequest(`/allowance-types/${id}/`, {
         method: "DELETE"
    })  
 }
 
 
 
 