type Props = {
  start_date: string;
  end_date: string;
};

export const getNumberOfDays = ({ start_date, end_date }: Props) => {
  const start = new Date(start_date);
  const end = new Date(end_date);

  // Difference in milliseconds
  const diffMs = end.getTime() - start.getTime();

  // Convert to days
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24)) + 1;

  console.log(`Difference in days: ${diffDays}`);

  return diffDays;
};
