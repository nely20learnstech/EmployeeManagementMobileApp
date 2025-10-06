import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import {
  fetchLeaveReport,
  fetchLeaveStatus,
  getLeaveBalance,
  getLeaveHistory,
  getLeaveRequest,
  getLeaveRequests,
  getLeaveType,
  getLeaveTypes,
} from "../api/leaves";

// Leave Types
export const fetchLeaveTypeQueryOptions = (leaveId: number | string) =>
  queryOptions({
    queryKey: ["leave-type", leaveId],
    queryFn: () => getLeaveType(leaveId),
    enabled: !!leaveId, // Only fetch if leaveId is not null
  });

export const fetchLeaveTypesQueryOptions = () =>
  queryOptions({
    queryKey: ["leave-types"],
    queryFn: getLeaveTypes,
  });

// Leave Requests
export const fetchLeaveRequestsQueryOptions = () =>
  queryOptions({
    queryKey: ["leaveRequests"],
    queryFn: getLeaveRequests,
  });


export const fetchLeaveRequestQueryOptions = (
  userId: string | number,
  options = {}
) =>
  queryOptions({
    queryKey: ["leaves", userId],
    queryFn: () => getLeaveRequest(userId),
    enabled: !!userId, // Only fetch if userId is not null
    ...options,
  });

// Leave Balances
export const fetchLeaveBalanceQueryOptions = (userId: string | number) =>
  queryOptions({
    queryKey: ["leaveBalance", userId],
    queryFn: () => getLeaveBalance(userId),
    enabled: !!userId, // Only fetch if userId is not null
  });

export const fetchLeaveHistoryQueryOptions = ()=>
  queryOptions({
    queryKey: ["leaveHistory"],
    queryFn: getLeaveHistory,
  })

  export const fetchLeaveReportQueryOptions = ()=>
    queryOptions({
      queryKey: ["leaveReport"],
      queryFn: fetchLeaveReport,
    })

    export const fetchLeaveStatusQueryOptions = (status :  string)=>
      queryOptions({
        queryKey: ["leaveStatus", status],
        queryFn: () => fetchLeaveStatus(status),
        staleTime: 0,
      })
  
