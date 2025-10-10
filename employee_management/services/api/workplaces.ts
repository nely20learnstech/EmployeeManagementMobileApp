
import { makeRequest } from '@/lib/makeRequest';
import type { Workplace, WorkplaceShift } from '../../types/workplace';

// Workplace

export const getWorkplace = async (workplaceId: number | null) : Promise<Workplace> => {
   return makeRequest(`/workplaces/${workplaceId}/`)
}


export const getWorkplaces = async(): Promise<Workplace[]> => {
    const data = await makeRequest("/workplaces/")
    return data
}


export const createWorkplace = async (workplace: Partial<Workplace>) => {
    return makeRequest(`/workplaces/`, {
        method: "POST",
        data: workplace,
    })
}


export const updateWorkplace= async(workplace: Partial<Workplace>) => {
   return makeRequest(`/workplaces/${workplace.id}/`, {
        method: "PATCH",
        data: workplace
   })
}


export const deleteWorkplace = async(id: number | string) => {
    return makeRequest(`/workplaces/${id}/`, {
        method: "DELETE"
   })  
}



// Workplace Shift
export const getWorkplaceShift = async (workplaceShiftId: number | null) : Promise<WorkplaceShift> => {
    return makeRequest(`/workplace-shifts/${workplaceShiftId}/`)
 }
 
 
 export const getWorkplaceShifts = async(): Promise<WorkplaceShift[]> => {
     const data = await makeRequest("/workplace-shifts/")
     return data.results
 }
 
 
 export const createWorkplaceShift = async (workplaceShift: Partial<WorkplaceShift>) => {
     return makeRequest(`/workplace-shifts/`, {
         method: "POST",
         data: workplaceShift,
     })
 }
 
 
 export const updateWorkplaceShift= async(workplaceShift: Partial<WorkplaceShift>) => {
    return makeRequest(`/workplace-shifts/${workplaceShift.id}/`, {
         method: "PATCH",
         data: workplaceShift
    })
 }
 
 
 export const deleteWorkplaceShift = async(id: number | string) => {
     return makeRequest(`/workplace-shifts/${id}/`, {
         method: "DELETE"
    })  
 }
 
 
 

 