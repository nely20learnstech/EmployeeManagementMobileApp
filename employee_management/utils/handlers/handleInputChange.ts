import type { ChangeEvent, Dispatch, SetStateAction } from "react"

/*
    A curried form handler that updates input state based on input changes. 
*/ 

export const handleInputChange = <T extends object>(
    setFormData: Dispatch<SetStateAction<T>>) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
) => {
    const {name, value, type} = event.target

    const finalValue = type === "date" ? new Date(value) : value

    setFormData((prev) => ({ ...prev, [name]: finalValue}))
}

// Usage in component
// import { handleFormChange } from "@/utils/handler/handleFormChange"

// const [formData, setFormData] = useState({ name: "", email: "" })

// const onChange = handleFormChange(setFormData)

// <input name="name" onChange={onChange} />
// <input name="email" onChange={onChange} />

