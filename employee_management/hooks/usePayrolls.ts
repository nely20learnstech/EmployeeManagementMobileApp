import { fetchEmployeePayrollQueryOptions, fetchPayrollQueryOptions, fetchPayrollsQueryOptions } from "@/services/queryOptions/payrollsQueryOptions"
import { useQuery, useSuspenseQuery } from "@tanstack/react-query"

export const usePayrolls = () => {
  return useSuspenseQuery(fetchPayrollsQueryOptions())
}

export const usePayroll = (payrollId: number | string) => {
    return useQuery(fetchPayrollQueryOptions(payrollId))
}


export const useEmployeePayroll = (employeeId: string) => {
  return useSuspenseQuery(fetchEmployeePayrollQueryOptions(employeeId))
}
