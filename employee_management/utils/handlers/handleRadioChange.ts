import type { ChangeEvent, Dispatch, SetStateAction } from "react"

export const handleRadioChange = <T extends object>(
    setFormData: Dispatch<SetStateAction<T>>
) => (
    event: ChangeEvent<HTMLInputElement>
) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value}))
}
