import type { Employee } from "./employee";

export interface Workplace {
    id: number;
    workplace_name: string;
    workplace_address: string;
}

export interface WorkplaceShift {
    id: number;
    employee: Employee;
    workplace: Workplace;
    shift: string;
}