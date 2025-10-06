import { type UseMutationResult } from "@tanstack/react-query"
import { toast } from "react-toastify";
import { getDocId } from "../docs/getDocId";
import { useDeleteEmployeeFile } from "../../hooks/useDeleteEmployeeFile";
import type { useMutationUploadDocuments } from "@/hooks/useEmployeeFiles";

type UploadVariables = {
    employeeId: string;
    file: File;
}

type UploadMultipleVariables = {
    employeeId: string;
    file: File[];
}

type DeleteVariables = {
    type: "resumes" | "cover-letters" | "multiple-documents"
    id: string | number
    employeeId: string
  }

type UploadResponse = any;

type uploadMutation = UseMutationResult<UploadResponse, unknown, UploadVariables>
// type uploadsMutation = UseMutationResult<UploadResponse, unknown, UploadVariables>

type DeleteMutation = UseMutationResult<void, unknown, string | number>

type DeleteMutationForFile = UseMutationResult<void, unknown, DeleteVariables, unknown>

export const handleUpload = (
    uploadMutation: uploadMutation,
    employeeId: string
) => 
    (event:  React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (file){
        uploadMutation.mutate({ employeeId, file})
    }
  }

export const handleDelete = async(
    fileId: string | number,
    deleteMutation: DeleteMutation
) => {
    if(confirm("Voulez-vous supprimer ce fichier ?")){
        try{
            await deleteMutation.mutateAsync(fileId)
            toast.success("Document supprimé avec succès.")
        }
        catch (error){
            toast.error("Erreur lors de la suppression.")
        }
    }
   }

export const handleUploads = (
    uploadMutation: ReturnType<typeof useMutationUploadDocuments>,
    employeeId: string
)=> 
async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;

    if (files && files.length > 0) {
        // Array.from(files).forEach(async (file) => {
            try
            {
                await uploadMutation.mutateAsync({ 
                    employeeId, 
                    files: Array.from(files) // Pass files as batch
                })
                toast.success(`${files.length} fichier(s) uploadé(s) avec succès.`)
            }catch (error) {
                toast.error(`Echec de l'upload : ${error}`)
            }
        // })
    }
}

export const handleDeleteEmployeeFile = async(
    doc: string,
    employeeId: string,
    type: DeleteVariables["type"],
    deleteMutation: DeleteMutationForFile
) => {
   
    const docId = getDocId(doc[0])
    console.log("doc")
    console.log(doc[0])

    if (!docId) {
        toast.error("Impossible de supprimer le fichier : ID manquant.")
        return
    }
      
    if (confirm("Voulez-vous supprimer ce fichier ?"))
    {
        try {
            await deleteMutation.mutateAsync({ type, id: docId, employeeId})
            toast.success("🗑️ Document supprimé avec succès.")

        } catch (error) {
            toast.error("Erreur lors de la suppression.")
        }
    }
}