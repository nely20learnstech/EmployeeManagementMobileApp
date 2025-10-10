import { makeRequest } from '@/lib/makeRequest';
import type { Department } from '../../types/department';


export const getDepartment = async (departmentId: number | null) : Promise<Department> => {
   return makeRequest(`/departments/${departmentId}/`)
}


export const getDepartments = async(): Promise<Department[]> => {
    const data = await makeRequest("/departments/")
    return data
}


export const createDepartment = async (department: Partial<Department>) => {
    return makeRequest(`/departments/`, {
        method: "POST",
        data: department,
    })
}


export const updateDepartment= async(department: Partial<Department>) => {
   return makeRequest(`/departments/${department.id}/`, {
        method: "PATCH",
        data: department
   })
}


export const deleteDepartment = async(id: number | string) => {
    return makeRequest(`/departments/${id}/`, {
        method: "DELETE"
   })  
}



