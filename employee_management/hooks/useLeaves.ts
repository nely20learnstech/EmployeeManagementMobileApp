import { useSuspenseQuery, useQuery, keepPreviousData } from "@tanstack/react-query"
import { fetchLeaveBalanceQueryOptions, fetchLeaveHistoryQueryOptions, fetchLeaveReportQueryOptions, fetchLeaveRequestQueryOptions, fetchLeaveRequestsQueryOptions, fetchLeaveStatusQueryOptions, fetchLeaveTypeQueryOptions, fetchLeaveTypesQueryOptions } from "../services/queryOptions/leaveQueryOptions"



export const useLeaveTypes = () => {
    return (useSuspenseQuery(fetchLeaveTypesQueryOptions()))
}

  
export const useLeaveType = (leaveId: number) => {
      return (useSuspenseQuery(fetchLeaveTypeQueryOptions(leaveId)))
}

export const useLeaveRequests = () => {
  return (useSuspenseQuery(fetchLeaveRequestsQueryOptions()))
}

export const useLeaveRequest = (userId: string | number, options = {}) => {
    return (useQuery(fetchLeaveRequestQueryOptions(userId, options)))
}
  
export const useLeaveBalances = (userId: string | number) => {
      return (useSuspenseQuery(fetchLeaveBalanceQueryOptions(userId)))
}


export const useLeaveHistory = () => {
  return (useSuspenseQuery(fetchLeaveHistoryQueryOptions()))
}


export const useLeaveReport = () => {
  return (useSuspenseQuery(fetchLeaveReportQueryOptions()))
}

export const useLeaveStatus = (status : string) => {
  return (useSuspenseQuery(fetchLeaveStatusQueryOptions(status)

))
}
