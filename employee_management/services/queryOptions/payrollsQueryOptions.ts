import { queryOptions } from "@tanstack/react-query";
import { getEmployeePayrolls, getPayroll, getPayrolls } from "../api/payrolls";

export const fetchPayrollsQueryOptions = () =>
  queryOptions({
    queryKey: ["payrolls"],
    queryFn: () => getPayrolls(),
  });

export const fetchPayrollQueryOptions = (payrollId: number | string) =>
  queryOptions({
    queryKey: ["payroll", payrollId],
    queryFn: () => getPayroll(payrollId),
    enabled: !!payrollId,
  });

export const fetchEmployeePayrollQueryOptions = (employeeId: string) =>
  queryOptions({
    queryKey: ["employeePayroll", employeeId],
    queryFn: () => getEmployeePayrolls(employeeId),
    enabled: !!employeeId,
  });
