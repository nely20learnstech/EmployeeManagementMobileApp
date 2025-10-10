import { makeRequest } from "@/lib/makeRequest";

export const uploadResumeFile = (employeeId: string, file: File) => {
  const formData = new FormData();
  formData.append("employee", employeeId);
  formData.append("file_uploaded", file);

  return makeRequest("resumes/", {
    method: "POST",
    data: formData,
  });
};

export const fetchEmployeeResume = (employeeId: string) =>
  makeRequest(`/resumes/?employee=${employeeId}`);

export const deleteEmployeeResume = (fileId: number | string) =>
  makeRequest(`/resumes/${fileId}/`, {
    method: "DELETE",
  });

export const uploadCoverLetterFile = (employeeId: string, file: File) => {
  const formData = new FormData();
  formData.append("employee", employeeId);
  formData.append("file_uploaded", file);

  return makeRequest("cover-letters/", {
    method: "POST",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const fetchEmployeeCoverLetter = (employeeId: string) =>
  makeRequest(`/cover-letters/?employee=${employeeId}/`);

export const deleteEmployeeCoverLetter = (fileId: number | string) =>
  makeRequest(`/cover-letters/${fileId}/`, {
    method: "DELETE",
  });


export const uploadEmployeeDocuments = (employeeId: string, files: File[]) => {
  const formData = new FormData();
  formData.append("employee", employeeId);
  
  files.forEach((file) => {
    formData.append("file_uploaded", file)
  });

  return makeRequest("/multiple-documents/", {
    method: "POST",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};


export const fetchEmployeeOtherDocuments = (employeeId: string) => 
    makeRequest(`/multiple-documents/?employee=${employeeId}`)


export const fetchAllEmployeesOtherDocuments = () => 
    makeRequest(`/multiple-documents/`)


// Generalize the delete function for all files


export const deleteEmployeeFile = async ({
  type,
  id,
}: {
    type: "resumes" | "cover-letters" | "multiple-documents"
    id: string | number
  }) => {

    return await makeRequest(`/${type}/${id}/`, {
      method: "DELETE",
    });
  
}

export const deleteEmployeeDocument = async (docId: string | number) => {
  return makeRequest(`/multiple-documents/${docId}/`,{
    method: "DELETE",
  });
};

export const deleteAllEmployeeDocuments = async (employeeId: string) => {
  return makeRequest(`/multiple-documents/all/?employee=${employeeId}`,{
    method: "DELETE",
  });
};

