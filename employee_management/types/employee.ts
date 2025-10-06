import type { Department } from "./department"
import type { JobRole } from "./jobRole"
import type { Workplace } from "./workplace"

export type Gender = "M" | "F"
export type EmploymentStatus = "active" | "retired" | "on_leave" | "suspended" | "terminated" 
export type MaritalStatus = "married" | "single" | "divorced" | "widowed"
export type Role = 'admin' | 'manager' | 'employee';


export interface Employee {
    employee_id: string;
    employee_username?: string;
    employee_first_name: string | null;
    employee_last_name: string;
    full_name?: string;
    employee_city: string;
    employee_country: string;
    employee_address: string;
    employee_phone_number: string;
    employee_email: string;
    employee_photo: string | null;
    employee_gender: Gender;
    employee_nationality: string|null;
    employee_national_identification_number: string | "";
    employee_passport: string;
    employee_emergency_contact_name: string | "";
    employee_emergency_contact_phone: string | "";
    employee_date_of_birth: string | null;
    employee_educational_qualification: string | "";
    employee_chronic_illness: string | "";
    employee_linkedin_url: string | "";
    
    employee_github_url: string | "";
    employee_portfolio_url: string | "";
    employee_workplace: Workplace[] | number[];
    employee_marital_status: MaritalStatus;
    
    employee_employment_status: EmploymentStatus | null;
    employee_job_role: JobRole | string ;
    employee_department: Department | string;
    employee_children_count: number | 0;
    // employee_salary_amount : string; // Decimalfields come as strings
    // employee_role : Role | null;   

    department_name?: string | null;
    job_role_name?: string | null;  
    email?: string;
    username?: string;
}

export interface Resume {
    resume_id: string;
    employee: string | Employee;
    file_uploaded: string;
    file_uploaded_at: string;
}


export interface CoverLetter {
    cover_letter_id: string;
    employee: Employee;
    file_uploaded: string;
    file_uploaded_at: string;
}

export interface EmployeeDocument {
    cover_letter_id: string;
    employee_document_id: Employee;
    file_uploaded: string;
    file_uploaded_at: string;
}