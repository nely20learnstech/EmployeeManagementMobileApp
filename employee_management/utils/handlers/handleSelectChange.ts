import type { ChangeEvent, Dispatch, SetStateAction } from "react";

export const handleSelectChange = <T extends object>(
  setFormData : Dispatch<SetStateAction<T>>  
  
) => (
  event: ChangeEvent<HTMLSelectElement>
) => {
    const { name, value } = event.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
}
