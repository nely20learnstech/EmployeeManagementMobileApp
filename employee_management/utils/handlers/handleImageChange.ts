import type { ChangeEvent } from "react";
/**
 * Handles image preview generation from input file.
 * 
 * @param e - The input change event.
 * @param setPreview - The function to set the preview image URL.
 */


export const handleImageChange = (e: ChangeEvent<HTMLInputElement>, setPreview: (url: string | null) => void) => {
    const file = e.target.files?.[0];

    if(file) {
        const imageURL = URL.createObjectURL(file);
        setPreview(imageURL);
    }
}
