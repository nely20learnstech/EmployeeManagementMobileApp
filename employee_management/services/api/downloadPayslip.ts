import { BASE_URL } from "@/lib/constants";
import axios from "axios";


// Download file with Axios manually (with progress)
export const downloadPayslip = async(
    payrollId: number | string,
    onProgress: (percent: number) => void
): Promise <void> => {
 

    const response = await axios.get(`${BASE_URL}/payrolls/${payrollId}/download`,  {
        responseType: "blob",
        onDownloadProgress: (event) => {
            const percent = Math.round((event.loaded * 100) /(event.total || 1));
            onProgress(percent);
        }
    });

    const contentType = response.headers?.['content-type'] || "application/pdf";

    // Try to extract filename from Content-Disposition header
    const disposition = response.headers['content-disposition'];
    const filenameMatch = disposition?.match(/filename="?([^"]+)"?/);
    const filename = filenameMatch?.[1] ?? `payslip_${payrollId}.pdf`;

    try
        {const blob = new Blob([response.data], {
            type: contentType
            });



            console.log("response file", response)

            // blob.text().then(console.log)

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        // link.setAttribute("download", filename)
        link.download = filename || "downloaded-file"
        document.body.appendChild(link);
        link.click();
        // link.remove();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);}
    catch(error){
        console.error("Error fetching the file:", error);
    }
}
