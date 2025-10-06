import type { Employee } from "./employee";

export interface PrimeType {
    id: number | string;
    prime_type_name: string;
    prime_type_description: string;
}


export interface Prime {
    id: number;
    prime_beneficiary?: Employee;
    prime_type: string | number;
    prime_amount: string | number;
    prime_issue_date: string;
}

