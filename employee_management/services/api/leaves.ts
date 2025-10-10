// Leaves API / API pour les congés
import type {
  LeaveRequest,
  LeaveBalance,
  LeaveType,
  LeavePolicy,
  LeaveHistory,
  LeaveStatus,
} from "@/types/leave";
import { makeRequest } from "./access";

//  LeaveTypes
export const getLeaveType = async (
  leaveTypeId: number | string
): Promise<LeaveType> => {
  return makeRequest(`/leave-types/${leaveTypeId}/`);
};

export const getLeaveTypes = async (): Promise<LeaveType[]> => {
  return makeRequest("/leave-types/");
};

export const getLeavePolicy = async (policyId: number | string) => {
  return makeRequest(`/leave-policy/${policyId}/`);
};

export const createLeavePolicy = async (leavePolicy: Partial<LeavePolicy>) => {
  return makeRequest("/leave-policy/", {
    method: "POST",
    data: leavePolicy,
  });
};

export const updateLeavePolicy = async (leavePolicy: Partial<LeavePolicy>) => {
  return makeRequest(`/leave-policy/1/`, {
    method: "PATCH",
    data: leavePolicy,
  });
};

export const createLeaveType = async (leaveType: Partial<LeaveType>) => {
  return makeRequest(`/leave-types/`, {
    method: "POST",
    data: leaveType,
  });
};

export const updateLeaveType = async (leaveType: Partial<LeaveType>) => {
  return makeRequest(`/leave-types/${leaveType.id}/`, {
    method: "PATCH",
    data: leaveType,
  });
};

export const deleteLeaveType = async (id: number | string) => {
  return makeRequest(`/leave-types/${id}/`, {
    method: "DELETE",
  });
};

//  Leave Requests
export const getLeaveRequest = async (
  leaveRequestId: number | string
): Promise<LeaveRequest[]> => {
  return makeRequest(`/leave-requests/?user_id=${leaveRequestId}`);
};

export const getLeaveRequests = async (): Promise<LeaveRequest[]> => {
  return makeRequest("/leave-requests/");
};

export const createLeaveRequest = async (leaveRequest: any) => {
  const formData = new FormData();

  Object.keys(leaveRequest).forEach((key) => {
    const value = leaveRequest[key];

    if (key !== "supporting_documents") formData.append(key, value);
  });

  // Add file if exists
  if (leaveRequest.supporting_documents instanceof File) {
    formData.append("supporting_documents", leaveRequest.supporting_documents);
  }

  return makeRequest(`/leave-requests/`, {
    method: "POST",
    data: formData,
  });
};

export const updateLeaveRequest = async (
  leaveRequest: Partial<LeaveRequest>
) => {
  return makeRequest(`/leave-requests/${leaveRequest.id}/`, {
    method: "PATCH",
    data: leaveRequest,
  });
};

export const deleteLeaveRequest = async (id: number | string) => {
  return makeRequest(`/leave-requests/${id}/`, {
    method: "DELETE",
  });
};

//  LeaveBalances
export const getLeaveBalance = async (
  userId: number | string
): Promise<LeaveBalance[]> => {
  return makeRequest(`/leave-balances/?user_id=${userId}/`);
};

export const getLeaveBalances = async (): Promise<LeaveBalance[]> => {
  return makeRequest("/leave-balances/");
};

export const createLeaveBalance = async (
  leaveBalance: Partial<LeaveBalance>
) => {
  return makeRequest(`/leave-balances/`, {
    method: "POST",
    data: leaveBalance,
  });
};

export const updateLeaveBalance = async (
  leaveBalance: Partial<LeaveBalance>
) => {
  return makeRequest(`/leave-balances/${leaveBalance.id}/`, {
    method: "PATCH",
    data: leaveBalance,
  });
};

export const deleteLeaveBalance = async (id: number | string) => {
  return makeRequest(`/leave-balances/${id}/`, {
    method: "DELETE",
  });
};

// Leave History
export const getUserLeaveHistory = async (
  userId: number | string
): Promise<LeaveHistory[]> => {
  return makeRequest(`/leave-balance-history/?user_id=${userId}/`);
};

export const getLeaveHistory = async (): Promise<LeaveHistory[]> => {
  return makeRequest("/leave-summary");
};

export const fetchLeaveReport = async () => {
  return makeRequest("/leave-reports");
};

export const fetchLeaveStatus = async (status: string) => {
  console.log("status sent to server = ", status);
  return makeRequest(`/leave-status/?status=${status}`);
};

