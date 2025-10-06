export type LeaveRequestStatus = "pending" | "approved" | "rejected"

export interface LeaveType {
    id: number | string;
    leave_type_name: string;
    leave_type_description: string;
    max_days_per_year: number;
}

export interface LeaveBalance {
    id: number | string;
    user: string;
    annual_leave:number; 
    remaining_leave:number;
}

export interface LeaveRequest {
    id: number;
    user: string;
    leave_type: string | number;
    start_date: Date | string;
    end_date: Date | string;
    reason: string;
    status: string;
    approved_by: string;
    total_days: number; 
    supporting_documents: string;
    leave_created_at : string;
    leave_updated_at : string;
    file_size: number;
    file_name: string;
    rejection_reason: string;
    warnings: string;
    errors: string;
    employee_first_name: string;
    employee_last_name: string;
    employee_department: string;
    employee_job_role: string;
}

export interface LeavePolicy {
    id: number;
    annual_leave_default: number;
}

export interface LeaveHistory {
    id: number;
    employee_user_id: string | number;
    employee_username: string;
    total_taken: number;
    remaining_days: number;
    leave_year: number;
}

export interface LeaveStatus{
    user__id: number;
    user__username: string;
    start_date__year: string | number;
    total_days: number;
}