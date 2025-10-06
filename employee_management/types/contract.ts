import type { Employee } from "./employee";

export type WorkModality = "on_site" | "remote" | "hybrid" | "full_time" | "part_time"| "flexible_hours"


export interface ContractType {
    id: number;
    contract_type_name: string;
    contract_type_description: string;
}


export interface Contract {
    id: number | string;
    employee: string,
    contract_type: ContractType | string ;
    contract_start_date: Date | string | null;
    contract_end_date: Date | string | null;
    salary_amount: string | number;
    contract_description: string;
    contract_work_standard_hours: string;
    contract_created_at: Date;
    contract_updated_at: Date;
    work_modality: WorkModality;
}


export interface ContractFormValues {
    id?: number | string;
    contract_type: ContractType | string;
    contract_start_date: Date | string | null;
    contract_end_date: Date | string | null;
    salary_amount: string | number;
    contract_description: string;
    contract_work_standard_hours: string;
    contract_created_at: Date;
    contract_updated_at: Date;
    work_modality: WorkModality;
}