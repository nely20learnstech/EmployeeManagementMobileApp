// Format currency
export const formatCurrency = (value: number | string) => {
    const number = typeof value === "string" ? parseFloat(value) : value;
    return number.toLocaleString("fr-FR", { style: "currency", currency: "MGA" });
  };