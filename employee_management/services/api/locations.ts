
import { makeRequest } from '@/lib/makeRequest';
import type { Location } from '../../types/location';


export const getLocation = async (locationId: number | string) : Promise<Location> => {
   return makeRequest(`/locations/${locationId}/`)
}


export const getLocations = async(): Promise<Location[]> => {
    const data = await makeRequest("/locations/")
    return data
}


export const createLocation = async (location: Partial<Location>) => {
    return makeRequest(`/locations/`, {
        method: "POST",
        data: location,
    })
}


export const updateLocation= async(location: Partial<Location>) => {
   return makeRequest(`/locations/${location.id}/`, {
        method: "PATCH",
        data: location
   })
}


export const deleteLocation = async(id: number | string) => {
    return makeRequest(`/locations/${id}/`, {
        method: "DELETE"
   })  
}



