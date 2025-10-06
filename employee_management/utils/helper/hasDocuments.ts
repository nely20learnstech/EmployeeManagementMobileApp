
export const hasDocuments = (data?:  any[]) => {
    if(!data?.length) return false;
    // only count documentswith a valid file
    return data.some((doc) => !!doc.file_uploaded); 
}
  


// export const hasDocuments = (data?: any[]) => 
//    !!data?.length
