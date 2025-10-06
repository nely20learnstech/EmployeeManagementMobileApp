import type { PositionedActivity } from "./assignActivityColumns";
import type { CSSProperties } from "react";


const HOUR_HEIGHT_IN_WEEK_VIEW = 64;
const HOUR_HEIGHT_IN_DAY_VIEW = 80;


export const getWeekActivityStyle = (activity: PositionedActivity) => {
  const startTime =
    parseInt(activity.start_time.split(":")[0], 10) * 60 +
    parseInt(activity.start_time.split(":")[1], 10);
  const endTime =
    parseInt(activity.end_time.split(":")[0], 10) * 60 +
    parseInt(activity.end_time.split(":")[1], 10);

  // const startDate = new Date(activity.start_date)
  // const endDate = new Date(activity.end_date)

  // const startTime = startDate.getHours() * 60 + startDate.getMinutes()
  // const endTime = endDate.getHours() * 60 + endDate.getMinutes()

  const top = (startTime / 60) * HOUR_HEIGHT_IN_WEEK_VIEW; // 60px per hour
  const height = ((endTime - startTime) / 60) * HOUR_HEIGHT_IN_WEEK_VIEW;


  const widthPercent = 100 / activity.totalColumns;
  const leftPercent = activity.column * widthPercent;

  console.log("width", widthPercent)

  return {
    top: `${top}px`,
    height: `${height}px`,
    left: `${leftPercent}%`,
    width: `${widthPercent}%`,
    position: "absolute" as CSSProperties["position"],
    zIndex: 10 + activity.column,
    // border: `2px solid ${getColorClass(activity.color, "bg")}`
  };
};


export const getDayActivityStyle = (activity: PositionedActivity) => {
  const startMinutes =
    parseInt(activity.start_time.split(":")[0], 10) * 60 +
    parseInt(activity.start_time.split(":")[1], 10);
  const endMinutes =
    parseInt(activity.end_time.split(":")[0], 10) * 60 +
    parseInt(activity.end_time.split(":")[1], 10);

  const top = (startMinutes / 60) * HOUR_HEIGHT_IN_DAY_VIEW; // 20 px per hour in day view

  const height = ((endMinutes - startMinutes) / 60) * HOUR_HEIGHT_IN_DAY_VIEW;


  const widthPercent = 100 / activity.totalColumns;
  const leftPercent = activity.column * widthPercent;

  return {
    top: `${top}px`,
    height: `${height}px`,
    left: `${leftPercent}%`,
    width: `${widthPercent}%`,
    // border: `2px solid ${getColorClass(activity.color, "bg")}`
    // position: "absolute",
  };
};
