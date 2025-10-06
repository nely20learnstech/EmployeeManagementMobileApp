import { activityColors } from "@/types/activity";

export  const getColorClass = (colorValue: string, type: "bg" | "light" | "text" | "border") => {
    const color = activityColors.find((c) => c.value === colorValue);
    if (!color) return colorValue;

    switch (type) {
      case "light":
        return color.light;
      case "text":
        return color.text;
        case "border":
            return color.border;
      default:
        return color.value;
    }
  };