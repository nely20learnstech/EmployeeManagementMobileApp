import { getPayslip } from "@/services/api/payrolls";
import type { FileMetadata } from "@/types/fileMetadata";
import { useQuery } from "@tanstack/react-query";



export const useFileMetadata = (payrollId: number | string) => {
    return useQuery<FileMetadata>({
        queryKey: ["file-metadata", payrollId],
        queryFn: () => getPayslip(payrollId),
        enabled: !!payrollId
    })
}
 