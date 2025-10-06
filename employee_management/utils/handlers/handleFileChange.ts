import { type ChangeEvent, type Dispatch, type SetStateAction } from 'react'

export const handleFileChange = <T extends object>(
    setFormData: Dispatch<SetStateAction<T>>
) => (
    event: ChangeEvent<HTMLInputElement>
) => {
    const { name, files } = event.target

    if(!files || files.length === 0) return

    setFormData((prev) => ({ ...prev, [name]: files[0]}))
}