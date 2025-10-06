import { handleImageChange as handleImageChangeUtil } from "@/utils/handlers/handleImageChange"
import { useState, type ChangeEvent } from "react"

export const useImagePreview = () => {
    const [preview, setPreview] = useState<string | null>(null);

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>)=>{
        handleImageChangeUtil(event, setPreview)
    }

  return { preview, handleImageChange}
}
