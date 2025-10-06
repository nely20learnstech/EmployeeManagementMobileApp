// import { useEffect, useRef } from "react"
// // Custom hook that encapsulates the auto-resize textarea functionality 

// export const useAutoResizeTextarea = () => {
//     const textareaRef = useRef(null)
  
//     // useEffect(() => {
//         const textarea = textareaRef.current

//         if(textarea !== null)
//         {
//             const autoResizeTextarea = () => {
//                 // Reset the height to auto
//                 textarea.style.height = "auto"; 
    
//                 // Set the height to match the content
//                 textarea.style.height = `${textarea.scrollHeight}px`
//             }
    
//             textarea.addEventListener("input", autoResizeTextarea)
    
//             return () => {
//                 textarea.removeEventListener("input", autoResizeTextarea)
//             }
//         }
//     // }, []);
  
//     return textareaRef;
// }
