import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchAllowanceQueryOptions, fetchAllowancesQueryOptions, fetchAllowanceTypeQueryOptions, fetchAllowanceTypesQueryOptions } from "../services/queryOptions/allowanceQueryOptions"


export const useAllowances = () => {
  return (useSuspenseQuery(fetchAllowancesQueryOptions()))
}

export const useAllowanceTypes = () => {
    return (useSuspenseQuery(fetchAllowanceTypesQueryOptions()))
}

export const useAllowance = (primeId: number) => {
    return (useSuspenseQuery(fetchAllowanceQueryOptions(primeId)))
  }
  
  export const useAllowanceType = (primeId: number) => {
      return (useSuspenseQuery(fetchAllowanceTypeQueryOptions(primeId)))
  }

