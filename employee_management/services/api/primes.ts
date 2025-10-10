
import { makeRequest } from '@/lib/makeRequest';
import type { Prime, PrimeType } from '../../types/prime';


export const getPrime = async (primeId: number | null) : Promise<Prime> => {
   return makeRequest(`/primes/${primeId}/`)
}


export const getPrimes = async(): Promise<Prime[]> => {
    const data = await makeRequest("/primes/")
    return data
}


export const createPrime = async (prime: Partial<Prime>) => {
    return makeRequest(`/primes/`, {
        method: "POST",
        data: prime,
    })
}


export const updatePrime= async(prime: Partial<Prime>) => {
   return makeRequest(`/primes/${prime.id}/`, {
        method: "PATCH",
        data: prime
   })
}


export const deletePrime = async(id: number | string) => {
    return makeRequest(`/primes/${id}/`, {
        method: "DELETE"
   })  
}



export const getPrimeType = async (primeId: number | string) : Promise<PrimeType> => {
    return makeRequest(`/prime-types/${primeId}/`)
 }
 
 
 export const getPrimeTypes = async(): Promise<PrimeType[]> => {
     const data = await makeRequest("/prime-types/")
     return data
 }
 
 
 export const createPrimeType = async (primeType: Partial<PrimeType>) => {
     return makeRequest(`/prime-types/`, {
         method: "POST",
         data: primeType,
     })
 }
 
 
 export const updatePrimeType= async(primeType: Partial<PrimeType>) => {
    return makeRequest(`/prime-types/${primeType.id}/`, {
         method: "PATCH",
         data: primeType
    })
 }
 
 
 export const deletePrimeType = async(id: number | string) => {
     return makeRequest(`/prime-types/${id}/`, {
         method: "DELETE"
    })  
 }
 
 
 
 