import { useCallback, useState } from "react";
import { toast } from "react-toastify";


export function useDownload() {
    const [progress, setProgress] = useState(0);
    const [isDownloading, setIsDownloading] = useState(false);

    const download = useCallback(async (downloadFn : (setProgress: (p: number) => void) => Promise <void>) => {
        try {
              setIsDownloading(true);
        
              await downloadFn(setProgress);
            } catch (error) {
              console.error("Téléchargement échoué", error);
              toast.error("Téléchargement échoué");
            } finally {
              setIsDownloading(false);
            }
    }, [])
  
    return { progress, isDownloading, download };
}
