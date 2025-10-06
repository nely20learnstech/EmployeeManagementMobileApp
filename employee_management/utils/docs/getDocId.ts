export const getDocId = (doc: any) => 
    doc.resume_id || doc.cover_letter_id || doc.employee_document_id || doc.id