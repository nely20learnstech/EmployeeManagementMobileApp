import type { Employee } from "./employee";

export interface Allowance {
    id: number;
    allowance_beneficiary?: Employee;
    allowance_type: string | number;
    allowance_amount: string | number;
    allowance_issue_date: string;
}

export interface AllowanceType {
    id: number | string;
    allowance_type_name: string;
    allowance_type_description: string;
}