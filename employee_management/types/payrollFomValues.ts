import type { Allowance } from "./allowance";
import type { Payroll } from "./payroll";
import type { Prime } from "./prime";

// export type PayrollFormValues = {
//   salaire_base: number;
//   number_of_workdays: number;
//   number_of_day_worked: number;
//   rappel: number;
//   overtime_hours: number;
//   overtime_hours_pay: number;
//   allowances: Allowance[];
//   allowanceIds: number[];
// }
interface AllowanceDraft extends Allowance {
  draft?: boolean;
}

interface PrimeDraft extends Prime {
  draft?: boolean;
}

export type PayrollFormValues = {
  payroll_id?: string | number;
  employee_name: string;
  payroll_created_at: Date;
  start_date: string;
  end_date: string;
  salaire_base: string | number;
  number_of_workdays: number;
  number_of_day_worked: number;
  overtime_hours: number;
  overtime_hours_pay: string | number;
  rappel: string | number;
  avance: string | number;
  payment_method: string;
  allowances: AllowanceDraft[];
  allowanceIds: number[];
  primes: PrimeDraft[];
  primeIds: number[];
  payment_status: "paid" | "unpaid";
}



export type UpdatePayrollPayload = Partial<PayrollFormValues> & {
    payroll_id: string | number;
    indemnite: number[];
    prime: number[];
    employee: string;
    apply_deductions: boolean;
};


// export function mapPayrollToFormValues(data: Payroll): PayrollFormValues {
//   return {
//     payroll_id: data.payroll_id,
//     employee_name: data.employee,
//     payroll_created_at: new Date(data.payroll_created_at),
//     start_date: data.start_date,
//     end_date: data.end_date,
//     salaire_base: data.salaire_base,
//     number_of_workdays: data.number_of_workdays,
//     number_of_day_worked: data.number_of_day_worked,
//     overtime_hours: data.overtime_hours,
//     overtime_hours_pay: data.overtime_hours_pay,
//     rappel: data.rappel,
//     payment_method: data.payment_method,
//     allowances: [],
//     allowanceIds: data.indemnite ?? [],
//     primes: [],
//     primeIds: data.prime ?? [],
//   };
// }
