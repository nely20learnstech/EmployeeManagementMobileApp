import { useState } from "react"

export const useModalForm = <T extends Record<string, any>> (initial: T) => {
    const [isOpen, setIsOpen] = useState(false)
    const [form, setForm] = useState<T>(initial)

    const open = () => setIsOpen(true)
    

    const updateForm = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target
        setForm((prev) => ({ ...prev, [name]: value}))
    }
  
    const resetForm = () => setForm(initial)

    const close = () => {
        setIsOpen(false),
        resetForm()
    }

    return {
        isOpen,
        form,
        open,
        close,
        updateForm,
        resetForm,
    }
}
