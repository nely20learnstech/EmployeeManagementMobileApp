// import { makeRequest } from "@/lib/makeRequest";
import type { Employee } from "../../types/employee";
import type { PaginatedResponse } from "../../types/pagination";
import { makeRequest } from "./access";


export const getEmployees = async (page = 1) : Promise<PaginatedResponse<Employee>> => {
    return makeRequest(`/employees/?page=${page}`)
}

export const getAllEmployees = async() : Promise<Employee[]> => {
    const data = await makeRequest(`/all-employees/`)
    return data
}

export const fetchCurrentEmployee = async (): Promise<Employee> => {
    const  data  = await makeRequest("/employees/me/", { method: "GET" });
    return data;
};


export const getEmployee = async (employeeId: string | number) => {
    return makeRequest(`/employees/${employeeId}/`)
}

export const createEmployee = async (employeeData: any) => {
    const formData = new FormData()

    // Add all non-file fields
    Object.keys(employeeData).forEach(key => {
        const value = employeeData[key];

        // Skip file fields and null /undefined values
        if (key !== 'employee_cv' && 
            key !== 'employee_cover_letter' && 
            key !== 'employee_photo' &&
            key !== 'employee_workplace'
        ) {
          formData.append(key, value);
        }
    })

    if(employeeData.employee_workplace){
        const workplaceIds = employeeData.employee_workplace
        workplaceIds.forEach((id: number) => {
            formData.append('employee_workplace', id.toString());
          });
    }
    // Add photo file if exists
    if(employeeData.employee_photo && employeeData.employee_photo instanceof File){
        formData.append("employee_photo", employeeData.employee_photo)
    }

    return makeRequest(`/employees/`, {
        method: "POST",
        data: formData,
    })
}


export const updateEmployee= async(employee: Partial<Employee>) => {
   return makeRequest(`/employees/${employee.employee_id}/`, {
        method: "PATCH",
        data: employee
   })
}

export const updateCurrentEmployee = async (employeeData: any) => {
    const formData = new FormData()

    // Add all non-file fields
    Object.keys(employeeData).forEach(key => {
        const value = employeeData[key];

        // Skip file fields and null /undefined values
        if (key !== 'employee_photo' &&
            key !== 'employee_workplace'
        ) {
          formData.append(key, value);
        }
    })

    if(employeeData.employee_workplace){
        const workplaceIds = employeeData.employee_workplace
        workplaceIds.forEach((id: number) => {
            formData.append('employee_workplace', id.toString());
          });
    }
    // Add photo file if exists
    if(employeeData.employee_photo && employeeData.employee_photo instanceof File){
        formData.append("employee_photo", employeeData.employee_photo)
    }

    return makeRequest(`/employees/${employeeData.employee_id}/`, {
        method: "PATCH",
        data: formData,
    })
}


export const deleteEmployee = async(id: number | string) => {
    return makeRequest(`/employees/${id}/`, {
        method: "DELETE"
   })  
}