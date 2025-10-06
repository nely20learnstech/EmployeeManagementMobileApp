import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { coverLetterQueryOptions, otherDocumentsQueryOptions, resumeQueryOptions } from "../services/queryOptions/fileQueryOptions"
import { deleteEmployeeCoverLetter, deleteEmployeeResume, uploadCoverLetterFile, uploadResumeFile, uploadEmployeeDocuments, deleteEmployeeDocument, deleteAllEmployeeDocuments } from "../services/api/files"
import { string } from "zod"
import { toast } from "react-toastify"


export const useEmployeeResumeFile = (employeeId: string) => {
  return useQuery(resumeQueryOptions(employeeId))
}

export const useEmployeeCoverLetterFile = (employeeId: string) =>
    useQuery(coverLetterQueryOptions(employeeId))


export const useEmployeeOtherDocument = (employeeId: string) =>
    useQuery(otherDocumentsQueryOptions(employeeId)) 


// Mutation hook for resume upload
export const useUploadEmployeeResume = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ employeeId, file }: {employeeId: string; file: File}) => 
            uploadResumeFile(employeeId, file),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["resumes", variables.employeeId] })
        }
    })
}

// Delete Mutation hook for resume upload 
export const useDeleteEmployeeResume = (employeeId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteEmployeeResume,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["resumes", employeeId]})
        }
    })
}

// Mutation hook for cover letter upload
export const useUploadEmployeeCoverLetter = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ employeeId, file }: {employeeId: string; file: File}) => 
            uploadCoverLetterFile(employeeId, file),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["cover-letters", variables.employeeId] })
        }
    })
}


// Delete mutation hook for cover letter upload
export const useDeleteEmployeeCoverLetter = (employeeId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteEmployeeCoverLetter,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cover-letters", employeeId]})
        }
    })
}


// Mutation hook for multiple files
export const useMutationUploadDocuments = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            employeeId,
            files,        
        }: {
            employeeId: string,
            files: File[]
        }) => {
            // Send all files in one batch
            return uploadEmployeeDocuments(employeeId, files)
        },
        onSuccess: (_, { employeeId }) => {
            queryClient.invalidateQueries({ queryKey: ["multiple-documents", employeeId]})
        }
    })  
}

export const useDeleteEmployeeDocument = (employeeId: string) => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: (docId: string | number) => deleteEmployeeDocument(docId),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["multiple-documents", employeeId] });
      },
    });
};


export const useDeleteAllEmployeeDocuments = () => {
    const queryClient  = useQueryClient();

    return useMutation({
        mutationFn: async (employeeId: string) => {
            const response = await deleteAllEmployeeDocuments(employeeId);

            return response;
        },
        onSuccess: (data, employeeId) => {
            const {deleted_count, failed_files} = data;

            if(deleted_count > 0){
                toast.success(`{deleted_count} documents supprimés`);
            }

            if (failed_files?.length){
                toast.error(`Échec pour: ${failed_files.join(", ")}`)
            }

            // Refetch employee documents
            queryClient.invalidateQueries({ queryKey: ["multiple-documents", employeeId]})
        },
        onError: (error: any) => {
            toast.error(`Erreur: ${error.message || "Impossible de supprimer les documents"}`)
        }
    });
}
  
