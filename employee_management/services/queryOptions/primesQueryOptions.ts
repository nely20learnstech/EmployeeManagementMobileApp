import { queryOptions } from "@tanstack/react-query";
import { getPrimes, getPrimeType, getPrimeTypes } from "../api/primes";

export const fetchPrimeTypeQueryOptions = (primeId: number | string) =>
  queryOptions({
    queryKey: ["prime-type", primeId],
    queryFn: () => getPrimeType(primeId),
    enabled: !!primeId, // Only fetch if primeId is not null
  });

export const fetchPrimeTypesQueryOptions = () =>
  queryOptions({
    queryKey: ["prime-types"],
    queryFn: getPrimeTypes,
  });

export const fetchPrimeQueryOptions = (primeId: number | string) =>
  queryOptions({
    queryKey: ["prime", primeId],
    queryFn: () => getPrimeType(primeId),
    enabled: !!primeId, // Only fetch if primeId is not null
  });

export const fetchPrimesQueryOptions = () =>
  queryOptions({
    queryKey: ["primes"],
    queryFn: getPrimes,
  });
