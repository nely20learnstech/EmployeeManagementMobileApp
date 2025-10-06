export type PaymentStatus = "unpaid" | "paid"

export interface Payroll {
    payroll_id: string;
    payroll_code: string;
    employee: string;
    payroll_date: Date;
    salaire_base: string | number;
    salaire_brut: string;
    salaire_journalier: string;
    salaire_mensuel: string;
    salaire_horaire: string;
    salaire_imposable: string;
    salaire_impose: string;
    hourly_pay: string;
    salaire_net: string;
    salaire_net_a_payer: string;
    tax_cnaps: string;
    tax_cnaps_paye_par_employeur: string;
    tax_smids: string;
    tax_smids_paye_par_employeur: string;
    tax_irsa: string;
    number_of_workdays: number;
    number_of_workhours: number;
    number_of_day_worked: number;
    overtime_hours: number;
    overtime_hours_pay: string | number;
    rappel: string | number;
    avance: string | number;
    indemnite: number[];
    prime: number[];
    payroll_created_at: Date;
    payroll_updated_at: Date;
    start_date: string;
    end_date: string;
    payment_status: PaymentStatus;
    payment_method: string;
    take_home_pay_with_repayment: string;
    employee_last_name?: string;
    employee_first_name?: string;
    employee_children_count?: number;
}