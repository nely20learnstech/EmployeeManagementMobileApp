import { type ChangeEvent, type Dispatch, type SetStateAction } from 'react'

export const handleCheckboxChange = <T extends object>(
    setFormData: Dispatch<SetStateAction<T>>
) => (
    event: ChangeEvent<HTMLInputElement>
) => {
    
    const { name, checked } = event.target
    setFormData((prev) => ({ ...prev, [name]: checked }))
}
