import { queryOptions } from "@tanstack/react-query";
import { getContract, getContracts, getContractType, getContractTypes, getEmployeeContract } from "../api/contracts";

export const fetchContractTypeQueryOptions = (contractId : number | null) => 
    queryOptions({
        queryKey: ['contract-type', contractId],
        queryFn: () => getContractType(contractId),
        enabled: !!contractId, // Only fetch if contractId is not null
    })


export const fetchContractTypesQueryOptions = () => 
    queryOptions({
        queryKey: ['contract-types'],
        queryFn: getContractTypes,
    })


    export const fetchContractQueryOptions = (contractId : number | null) => 
        queryOptions({
            queryKey: ['contracts', contractId],
            queryFn: () => getContract(contractId),
            enabled: !!contractId, // Only fetch if contractId is not null
        })
    
        export const fetchEmployeeContractQueryOptions = (employeeId : string) => 
            queryOptions({
                queryKey: ['contracts', employeeId],
                queryFn: () => getEmployeeContract(employeeId),
                enabled: !!employeeId, // Only fetch if employeeId is not null
            })
    
    export const fetchContractsQueryOptions = () => 
        queryOptions({
            queryKey: ['contracts'],
            queryFn: getContracts,
        })
