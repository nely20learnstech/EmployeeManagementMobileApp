import { queryOptions } from "@tanstack/react-query";
import { getAllowances, getAllowanceType, getAllowanceTypes } from "../api/allowances";

export const fetchAllowanceTypeQueryOptions = (allowanceId : number | string) => 
    queryOptions({
        queryKey: ['allowance-type', allowanceId],
        queryFn: () => getAllowanceType(allowanceId),
        enabled: !!allowanceId, // Only fetch if allowanceId is not null
    })


export const fetchAllowanceTypesQueryOptions = () => 
    queryOptions({
        queryKey: ['allowance-types'],
        queryFn: getAllowanceTypes,
    })


    export const fetchAllowanceQueryOptions = (allowanceId : number | string) => 
        queryOptions({
            queryKey: ['allowance', allowanceId],
            queryFn: () => getAllowanceType(allowanceId),
            enabled: !!allowanceId, // Only fetch if allowanceId is not null
        })
    
    
    export const fetchAllowancesQueryOptions = () => 
        queryOptions({
            queryKey: ['allowances'],
            queryFn: getAllowances,
        })
