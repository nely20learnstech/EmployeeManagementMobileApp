import type { Activity } from "@/types/activity";

export interface PositionedActivity extends Activity {
    column: number;
    totalColumns: number;
}

export const assignActivityColumns = (activities: Activity[]): PositionedActivity[] => {
    const sorted = [...activities].sort(
        (a, b) => 
            new Date(a.start_date).getTime() -
            new Date(b.start_date).getTime()
    );

    const positioned: PositionedActivity[] = [];

    sorted.forEach((activity) => {
        const start = new Date(activity.start_date).getTime();
        const end = new Date(activity.end_date).getTime();

        const overlapping = positioned.filter(
            (a) => 
                Math.max(new Date(a.start_date).getTime(), start) <
                Math.min(new Date(a.end_date).getTime(), end)
        );

        const sameEmployee = overlapping
            .filter((a) => a.employee === activity.employee)
      
        
            const differentEmployees = overlapping
            .filter((a) => a.employee !== activity.employee)
           

        let column = 0;

        if(sameEmployee.length > 0){
            // Same amployee → stack vertically (same column as first overlapping activity)
            column = sameEmployee[0].column;
        }
        else {
            // Different employee → assign next free column
      const usedColumns = differentEmployees.map((a) => a.column);
            while (usedColumns.includes(column))
                column ++;
        }

        // Total columns = max number of distinct employees overlapping

        const distinctEmployees = new Set([
            ...overlapping.map((a) => a.employee),
            activity.employee,
        ])
        // const totalColumns = Math.max(overlapping.length + 1, 1);

        const totalColumns = distinctEmployees.size

        positioned.push({...activity, column, totalColumns})

    })

    return positioned;
}


// export const assignWeekActivityColumns = (activities: Activity[]): PositionedActivity[] => {
//     const sorted = [...activities].sort(
//         (a, b) => 
//             new Date(a.start_date + "T" + a.start_time).getTime() -
//             new Date(b.start_date + "T" + b.start_time).getTime()
//     );

//     const positioned: PositionedActivity[] = [];

//     sorted.forEach((activity) => {
//         const start = new Date(activity.start_date + "T" + activity.start_time).getTime();
//         const end = new Date(activity.end_date + "T" + activity.end_time).getTime();

//         const overlapping = positioned.filter(
//             (a) => 
//                 Math.max(new Date(a.start_date + "T" + a.start_time).getTime(), start) <
//                 Math.min(new Date(a.end_date + "T" + a.end_time).getTime(), end)
//         );

//         const sameEmployee = overlapping
//             .filter((a) => a.employee === activity.employee)
      
        
//             const differentEmployees = overlapping
//             .filter((a) => a.employee !== activity.employee)
           

//         let column = 0;

//         if(sameEmployee.length > 0){
//             // Same amployee → stack vertically (same column as first overlapping activity)
//             column = sameEmployee[0].column;
//         }
//         else {
//             // Different employee → assign next free column
//       const usedColumns = differentEmployees.map((a) => a.column);
//             while (usedColumns.includes(column))
//                 column ++;
//         }

//         // Total columns = max number of distinct employees overlapping

//         const distinctEmployees = new Set([
//             ...overlapping.map((a) => a.employee),
//             activity.employee,
//         ])
//         // const totalColumns = Math.max(overlapping.length + 1, 1);

//         // Compute max columns in this ovrlapping groupe
//         const allColumns = [...overlapping.map(a => a.column), column]
//         // const totalColumns = distinctEmployees.size
//         const totalColumns = Math.max(...allColumns) + 1;

//         positioned.push({...activity, column, totalColumns})

//     })

//     return positioned;
// }


// export const assignWeekActivityColumns = (activities: Activity[]): PositionedActivity[] => {
//     // Sort activities by start datetime
//     const sorted = [...activities].sort(
//       (a, b) =>
//         new Date(a.start_date).getTime() -
//         new Date(b.start_date).getTime()
//     );
  
//     const positioned: PositionedActivity[] = [];
  
//     sorted.forEach((activity) => {
//       const start = new Date(activity.start_date).getTime();
//       const end = new Date(activity.end_date).getTime();
  
//       // Find overlapping activities
//       const overlapping = positioned.filter(
//         (a) =>
//           Math.max(new Date(a.start_date).getTime(), start) <
//           Math.min(new Date(a.end_date).getTime(), end)
//       );

//     // Now avoid conflicts with all ovrellaping columns
//     const usedColumns = overlapping.map((a) => a.column);
  
//       // Determine column for this activity (avoid conflicts for same employee)
//     //   const sameEmployeeColumns = overlapping
//     //     .filter((a) => a.employee === activity.employee)
//     //     .map((a) => a.column);

//     // Stack vertically for same employee → force column 0
//       if(overlapping.some((a) => a.employee === activity.employee)) {
//         positioned.push({ ...activity, column: 0, totalColumns: 1});
//         return;
//       }
  
//       let column = 0;
//       while (usedColumns.includes(column)) column++;
  
//       // Compute max columns in this overlapping group
//       const allColumns = [...usedColumns, column];
//       const totalColumns = Math.max(...allColumns) + 1;

//     //   Update totalColumns for all overlapping activities
//       overlapping.forEach((a) => {
//         a.totalColumns = Math.max(a.totalColumns, totalColumns);
//       })
  
//       positioned.push({ ...activity, column, totalColumns });
//     });
  
//     return positioned;
//   };


// export const assignWeekActivityColumns = (activities: Activity[]): PositionedActivity[] => {
//   // Sort activities by start datetime
//   const sorted = [...activities].sort(
//     (a, b) =>
//       new Date(a.start_date).getTime() -
//       new Date(b.start_date).getTime()
//   );

//   const positioned: PositionedActivity[] = [];

//   sorted.forEach((activity) => {
//     const start = new Date(activity.start_date).getTime();
//     const end = new Date(activity.end_date).getTime();

//     // Find overlapping activities
//     const overlapping = positioned.filter(
//       (a) =>
//         Math.max(new Date(a.start_date).getTime(), start) <
//         Math.min(new Date(a.end_date).getTime(), end)
//     );

//   // Now avoid conflicts with all ovrellaping columns
//   const usedColumns = overlapping.map((a) => a.column);

//     // Determine column for this activity (avoid conflicts for same employee)
//   //   const sameEmployeeColumns = overlapping
//   //     .filter((a) => a.employee === activity.employee)
//   //     .map((a) => a.column);

//   // Stack vertically for same employee → force column 0
//     // if(overlapping.some((a) => a.employee === activity.employee)) {
//     //   positioned.push({ ...activity, column: 0, totalColumns: 1});
//     //   return;
//     // }

//     let column = 0;
//     while (usedColumns.includes(column)) column++;

//     // Compute max columns in this overlapping group
//     const allColumns = [...usedColumns, column];
//     const totalColumns = Math.max(...allColumns) + 1;

//   //   Update totalColumns for all overlapping activities
//     overlapping.forEach((a) => {
//       a.totalColumns = Math.max(a.totalColumns, totalColumns);
//     })

//     positioned.push({ ...activity, column, totalColumns });
//   });

//   return positioned;
// };
  


export const assignWeekActivityColumns = (
  activities: Activity[]
): PositionedActivity[] => {
  // Sort activities by start datetime
  const sorted = [...activities].sort(
    (a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
  );

  const positioned: PositionedActivity[] = [];

  sorted.forEach((activity) => {
    const start = new Date(activity.start_date).getTime();
    const end = new Date(activity.end_date).getTime();

    // Find all currently positioned activities that overlap with this one
    const overlapping = positioned.filter(
      (a) =>
        Math.max(new Date(a.start_date).getTime(), start) <
        Math.min(new Date(a.end_date).getTime(), end)
    );

    // Compute which columns are already used in this overlapping group
    const usedColumns = overlapping.map((a) => a.column);

    // Assign the first free column
    let column = 0;
    while (usedColumns.includes(column)) column++;

    // Total columns = max of overlapping + current
    const allColumns = [...usedColumns, column];
    const totalColumns = Math.max(...allColumns) + 1;

    // Update totalColumns for all overlapping activities
    overlapping.forEach((a) => {
      a.totalColumns = Math.max(a.totalColumns, totalColumns);
    });

    positioned.push({ ...activity, column, totalColumns });
  });

  return positioned;
};
