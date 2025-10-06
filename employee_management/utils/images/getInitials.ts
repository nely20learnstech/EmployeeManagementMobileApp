import type { Employee } from "@/types/employee";

export const getEmployeeInitials = (employee: Employee): string => {
  const firstNameInitial = employee.employee_first_name?.[0] ?? "";
  const lastNameInitial = employee.employee_last_name?.[0] ?? "";

  return `${firstNameInitial}${lastNameInitial}`.toUpperCase();
};