import { useSuspenseQuery } from "@tanstack/react-query"
import { fetchPrimeQueryOptions, fetchPrimesQueryOptions, fetchPrimeTypeQueryOptions, fetchPrimeTypesQueryOptions } from "../services/queryOptions/primesQueryOptions"


export const usePrimes = () => {
  return (useSuspenseQuery(fetchPrimesQueryOptions()))
}

export const usePrimeTypes = () => {
    return (useSuspenseQuery(fetchPrimeTypesQueryOptions()))
}

export const usePrime = (primeId: number) => {
    return (useSuspenseQuery(fetchPrimeQueryOptions(primeId)))
  }
  
  export const usePrimeType = (primeId: number) => {
      return (useSuspenseQuery(fetchPrimeTypeQueryOptions(primeId)))
  }

