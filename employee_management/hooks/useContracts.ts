import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchContractQueryOptions, fetchContractsQueryOptions, fetchContractTypeQueryOptions, fetchContractTypesQueryOptions, fetchEmployeeContractQueryOptions } from "../services/queryOptions/contractsQueryOptions"


export const useContracts = () => {
  return (useSuspenseQuery(fetchContractsQueryOptions()))
}

export const useContractTypes = () => {
    return (useSuspenseQuery(fetchContractTypesQueryOptions()))
}

export const useContract = (contractId: number) => {
    return (useSuspenseQuery(fetchContractQueryOptions(contractId)))
  }

  export const useEmployeeContract = (employeeId: string) => {
    return (useSuspenseQuery(fetchEmployeeContractQueryOptions(employeeId)))
  }
  
  export const useContractType = (contractId: number) => {
      return (useSuspenseQuery(fetchContractTypeQueryOptions(contractId)))
  }

