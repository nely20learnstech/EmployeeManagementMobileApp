
import { queryOptions } from "@tanstack/react-query"
import { fetchCurrentEmployee, getAllEmployees, getEmployee, getEmployees } from "../api/employees"


export const fetchEmployeesQueryOptions = (page? : number) =>
  queryOptions({
    queryKey: ['employees', page],
    queryFn: () => getEmployees(page),
    placeholderData: (prev) => prev,
  })


  export const fetchAllEmployeesQueryOptions = () =>
    queryOptions({
      queryKey: ['employees'],
      queryFn: getAllEmployees,
    })


  export const fetchEmployeeQueryOptions = (employeeId: string | number) =>
    queryOptions({
      queryKey: ['employee', employeeId],
      queryFn: () => getEmployee(employeeId),
      enabled: !!employeeId, // disables query if employeeId is falsy.
    })


    export const fetchCurrentEmployeesQueryOptions = (options = {}) =>{

      
    return queryOptions({
        queryKey: ['currentEmployees'],
        queryFn: fetchCurrentEmployee,
        staleTime: 1000 * 60 * 1,
      })
    }
