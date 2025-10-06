export interface SalaryAdvance {
    id: number;
    employee: string;
    requested_amount: string | number;
    take_home_pay: string | number;
    max_rate: number;
    chosen_rate: number;
    months: number;
    start_date: string;
    salary_advance_created_date: string;
    salary_advance_reason: string;
    draft?: boolean;
}

export interface RepaymentSchedule {
    id: number;
    loan: number;
    month: string;
    payment: number | string;
    remaining_amount: number | string;
}