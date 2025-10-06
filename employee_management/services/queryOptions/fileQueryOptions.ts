import { queryOptions } from '@tanstack/react-query'
import { fetchEmployeeCoverLetter, fetchEmployeeOtherDocuments, fetchEmployeeResume } from '../api/files'

export const resumeQueryOptions = (employeeId: string) => {
    return queryOptions({
        queryKey: ["resumes", employeeId],
        queryFn: () => fetchEmployeeResume(employeeId),
    })
}


export const coverLetterQueryOptions = (employeeId: string) => {
    return queryOptions({
        queryKey: ["cover-letters", employeeId],
        queryFn: () => fetchEmployeeCoverLetter(employeeId),
    })
}


export const otherDocumentsQueryOptions = (employeeId: string) => {
    return queryOptions({
        queryKey: ["multiple-documents", employeeId],
        queryFn: () => fetchEmployeeOtherDocuments(employeeId),
    })
}