import { useState } from "react"

export const useCustomFormState = <T extends object>(initialData: T) => {
    const [formData, setFormData] = useState<T>(initialData)
    const resetForm = () => setFormData(initialData)

  return { formData, setFormData, resetForm }
}
