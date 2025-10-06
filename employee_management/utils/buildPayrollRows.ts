import type { Allowance, AllowanceType } from "@/types/allowance";
import type { Department } from "@/types/department";
import type { Employee } from "@/types/employee";
import type { JobRole } from "@/types/jobRole";
import type { PaymentStatus, Payroll } from "@/types/payroll";
import type { Prime, PrimeType } from "@/types/prime";

export type PayrollRow = {
    id: string;
    employeeName: string;
    position: string ;
    department: string ;
    base_salary: string | number;
    daily_pay: string;
    worked_day: number;
    workdays: number;
    allowances: { id: number | string; label: string; amount: number | string }[];
    primes: { id: number | string; label: string; amount: number | string}[];
    cnaps: string,
    employer_cnaps?: string;
    smids: string,
    employer_smids?: string;
    irsa: string,
    net_salary: string;
    take_home_pay: string;
    payment_methods: string;
    period: string | Date;
    rappel: string | number;
    salaire_brut: string;
    salaire_mensuel: string;
    salaire_horaire: string;
    salaire_imposable: string;
    salaire_impose: string;
    payroll_created_at: Date;
    payroll_updated_at: Date;
    start_date: string;
    end_date: string;
    payment_status: PaymentStatus;
    children_count: number;
    overtime_hours: number;
    overtime_hours_pay: string | number;
};
  

export const buildPayrollRows = (
    payrolls: Payroll[],
    employees: Employee[],
    allowances: Allowance[],
    allowanceTypes: AllowanceType[],
    primes: Prime[],
    primeTypes: PrimeType[],
    departments: Department[],
    jobRoles: JobRole[],

): PayrollRow[] => {

    return payrolls.map((payroll) => {
        console.log("employees", employees)
        const employee = employees.find((e) => e.employee_id === payroll.employee);
        
        console.log("employee =", payroll.employee)
        const department = departments.find(
            (d) => d.id === Number(employee?.employee_department) 
          );
          
          const jobRole = jobRoles.find(
            (d) => d.id === Number(employee?.employee_job_role) 
          );
        const employeeAllowances = payroll.indemnite
        .map((allowanceId) => allowances.find((a) => a.id === allowanceId))
        .filter(Boolean) as Allowance[];

        const allowanceRows = employeeAllowances.map((a) => {
            const type = allowanceTypes.find((type) => type.id === a.allowance_type)

            return{
                id: a.id,
                label: type?.allowance_type_name || "Indemnité inconnue",
                amount: a.allowance_amount,
            }
        })

        const employeePrimes = payroll.prime
        .map((primeId) => primes.find((prime) => prime.id === primeId))
        .filter(Boolean) as Prime[];

        const primeRows = employeePrimes.map((p) => {
            const type = primeTypes.find((type) => type.id === p.prime_type)

            return{
                id: p.id,
                label: type?.prime_type_name || "Indemnité inconnue",
                amount: p.prime_amount,
            }
        })

        return {
            id: payroll.payroll_id,
            employeeName: employee
            ? `${employee.employee_last_name} ${employee.employee_first_name}`
            : "Inconnu",
            children_count: employee?.employee_children_count || 0,
            position: jobRole?.job_role_name || "Non spécifié",
            department: department?.department_name || "Non spécifié",
            worked_day: payroll.number_of_day_worked,
            workdays: payroll.number_of_workdays,
            base_salary: payroll.salaire_base,
            cnaps:payroll.tax_cnaps,
            employer_cnaps: payroll.tax_cnaps_paye_par_employeur,
            smids:payroll.tax_smids,
            employer_smids: payroll.tax_smids_paye_par_employeur,
            irsa:payroll.tax_irsa,
            allowances:allowanceRows,
            primes: primeRows,
            daily_pay: payroll.salaire_journalier,
            net_salary: payroll.salaire_net,
            take_home_pay: payroll.salaire_net_a_payer,
            payment_methods: payroll.payment_method,
            period: payroll?.payroll_date || payroll?.payroll_updated_at || payroll?.payroll_created_at,
            rappel: payroll.rappel ,
            salaire_brut: payroll.salaire_brut,
            salaire_mensuel: payroll.salaire_mensuel,
            salaire_horaire: payroll.salaire_horaire,
            salaire_imposable: payroll.salaire_imposable,
            salaire_impose: payroll.salaire_impose,
            payroll_created_at: payroll.payroll_created_at,
            payroll_updated_at: payroll.payroll_updated_at,
            start_date: payroll.start_date,
            end_date: payroll.end_date,
            payment_status: payroll.payment_status,
            overtime_hours: payroll.overtime_hours,
            overtime_hours_pay:  payroll.overtime_hours_pay,
        }
    })
}


export const buildEmployeePayrollRows = (
    payrolls: Payroll[],
    employee: Employee,
    allowances: Allowance[],
    allowanceTypes: AllowanceType[],
    primes: Prime[],
    primeTypes: PrimeType[],
    departments: Department[],
    jobRoles: JobRole[],

): PayrollRow[] => {

    const employeePayrolls = payrolls.filter(
        (payroll) => payroll.employee == employee.employee_id
    )

    return employeePayrolls.map((payroll) => {
   
        const department = departments.find(
            (d) => d.id === Number(employee?.employee_department) 
          );
          
          const jobRole = jobRoles.find(
            (d) => d.id === Number(employee?.employee_job_role) 
          );

        const employeeAllowances = payroll.indemnite
        .map((allowanceId) => allowances.find((a) => a.id === allowanceId))
        .filter(Boolean) as Allowance[];

        const allowanceRows = employeeAllowances.map((a) => {
            const type = allowanceTypes.find((type) => type.id === a.allowance_type)

            return{
                id: a.id,
                label: type?.allowance_type_name || "Indemnité inconnue",
                amount: a.allowance_amount,
            }
        })

        const employeePrimes = payroll.prime
        .map((primeId) => primes.find((prime) => prime.id === primeId))
        .filter(Boolean) as Prime[];
        

        const primeRows = employeePrimes.map((p) => {
            const type = primeTypes.find((type) => type.id === p.prime_type)

            return{
                id: p.id,
                label: type?.prime_type_name || "Indemnité inconnue",
                amount: p.prime_amount,
            }
        })

        return {
            id: payroll.payroll_id,
            employeeName: employee
            ? `${employee.employee_last_name} ${employee.employee_first_name}`
            : "Inconnu",
            children_count: employee?.employee_children_count || 0,
            position: jobRole?.job_role_name || "Non spécifié",
            department: department?.department_name || "Non spécifié",
            worked_day: payroll.number_of_day_worked,
            workdays: payroll.number_of_workdays,
            base_salary: payroll.salaire_base,
            cnaps:payroll.tax_cnaps,
            // employer_cnaps: payroll.tax_cnaps_paye_par_employeur,
            smids:payroll.tax_smids,
            // employer_smids: payroll.tax_smids_paye_par_employeur,
            irsa:payroll.tax_irsa,
            allowances:allowanceRows,
            primes: primeRows,
            daily_pay: payroll.salaire_journalier,
            net_salary: payroll.salaire_net,
            take_home_pay: payroll.salaire_net_a_payer,
            payment_methods: payroll.payment_method,
            period: payroll?.payroll_date || payroll?.payroll_updated_at || payroll?.payroll_created_at,
            rappel: payroll.rappel,
            salaire_brut: payroll.salaire_brut,
            salaire_mensuel: payroll.salaire_mensuel,
            salaire_horaire: payroll.salaire_horaire,
            salaire_imposable: payroll.salaire_imposable,
            salaire_impose: payroll.salaire_impose,
            payroll_created_at: payroll.payroll_created_at,
            payroll_updated_at: payroll.payroll_updated_at,
            start_date: payroll.start_date,
            end_date: payroll.end_date,
            payment_status: payroll.payment_status,
            overtime_hours: payroll.overtime_hours,
            overtime_hours_pay:  payroll.overtime_hours_pay,
        }
    })
}