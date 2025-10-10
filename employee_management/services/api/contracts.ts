
import { makeRequest } from '@/lib/makeRequest';
import type { Contract, ContractType } from '../../types/contract';


export const getContract = async (contractId: number | null) : Promise<Contract> => {
   return makeRequest(`/contracts/${contractId}/`)
}

export const getEmployeeContract = async (employeeId: string) : Promise<Contract[]> => {
    const data = await makeRequest(`/contracts/?employee=${employeeId}`)
    return data
}


export const getContracts = async(): Promise<Contract[]> => {
    const data = await makeRequest("/contracts/")
    return data
}


export const createContract = async (contract: Partial<Contract>) => {
    return makeRequest(`/contracts/`, {
        method: "POST",
        data: contract,
    })
}


export const updateContract= async(contract: Partial<Contract>) => {
   return makeRequest(`/contracts/${contract.id}/`, {
        method: "PATCH",
        data: contract
   })
}


export const deleteContract = async(id: number | string) => {
    return makeRequest(`/contracts/${id}/`, {
        method: "DELETE"
   })  
}



export const getContractType = async (contractId: number | null) : Promise<ContractType> => {
    return makeRequest(`/contract-types/${contractId}/`)
 }
 
 
 export const getContractTypes = async(): Promise<ContractType[]> => {
     const data = await makeRequest("/contract-types/")
     return data
 }
 
 
 export const createContractType = async (contractType: Partial<ContractType>) => {
     return makeRequest(`/contract-types/`, {
         method: "POST",
         data: contractType,
     })
 }
 
 
 export const updateContractType= async(contractType: Partial<ContractType>) => {
    return makeRequest(`/contract-types/${contractType.id}/`, {
         method: "PATCH",
         data: contractType
    })
 }
 
 
 export const deleteContractType = async(id: number | string) => {
     return makeRequest(`/contract-types/${id}/`, {
         method: "DELETE"
    })  
 }
 
 
 
 