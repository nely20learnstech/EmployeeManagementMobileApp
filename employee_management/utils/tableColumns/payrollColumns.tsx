import type { PayrollRow } from '@/utils/buildPayrollRows'
import { formatCurrency } from '@/utils/formatter/formatCurrency'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import ActionPayroll from '@/components/ActionPayroll'
import { StatusBadge } from '@/components/StatusBadge'
import ActionsForEmployee from '@/components/ActionsForEmployee'


export const columns: ColumnDef<PayrollRow>[] = [
    {
      accessorKey: "employeeName",
      header: "Nom complet",
      meta: { align: "left" },
    },
    {
      accessorKey: "position",
      header: "Poste occupé",
      meta: { align: "left" },
    },
    {
      accessorKey: "department",
      header: "Département",
      meta: { align: "left" },
    },
    {
      accessorKey: "period",
      header: "Date de création",
      cell: ({row}) => (
        <span>{format(row.original.period, "PPP", {locale: fr})}</span>
      ),
      meta: { align: "left" },
    },
    {
      accessorKey: "start_date",
      header: "Date de début",
      cell: ({row}) => (
        <span>{format(row.original.start_date, "PPP", {locale: fr})}</span>
      ),
      meta: { align: "left" },
    },
    {
      accessorKey: "end_date",
      header: "Date de fin",
      cell: ({row}) => (
        <span>{format(row.original.end_date, "PPP", {locale: fr})}</span>
      ),
      meta: { align: "left" },
    },
    {
      accessorKey: "children_count",
      header: "Nombre d'enfants",
      meta: { align: "center" },
    },
    {
      accessorKey: "base_salary",
      header: "Salaire de base",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.base_salary)}</span>
      ),
      meta: { align: "left" },
    },
    {
      accessorKey: "workdays",
      header: "Jours ouvrés",
      meta: { align: "center" },
    },
    {
      accessorKey: "worked_day",
      header: "Jours travaillés",
      meta: { align: "center" },
    },
    {
      accessorKey: "salaire_mensuel",
      header: "Salaire mensuel",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.salaire_mensuel)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "salaire_horaire",
      header: "Salaire horaire",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.salaire_horaire)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "daily_pay",
      header: "Salaire journalier",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.daily_pay)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "allowances",
      header: "Indemnité",
      cell: ({ row }) => (
        <ul className='list-disc pl-4 space-y-2 list-inside dark:text-gray-400 text-outer-space'>
          {row.original.allowances.map((allowance) => (
            <li key={allowance.id}>
                {allowance.label} : {formatCurrency(allowance.amount)}
            </li>
          ))}
        </ul>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "primes",
      header: "Primes",
      cell: ({ row }) => (
        <ul className='list-disc pl-4 space-y-2 list-inside dark:text-gray-400 text-outer-space'>
          {row.original.primes.map((prime) => (
            <li key={prime.id}>
                {prime.label} : {formatCurrency(prime.amount)}
            </li>
          ))}
        </ul>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "salaire_brut",
      header: "Total brut",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.salaire_brut)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "cnaps",
      header: "CNaPS payé par l'employé",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.cnaps)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "employer_cnaps",
      header: "CNaPS payé par l'employeur",
      cell: ({ row }) => {
        if (!row.original.employer_cnaps) return null;
        return <span className=" text-right">{formatCurrency(row.original.employer_cnaps)}</span>
      },
      meta: { align: "right" },
    },
    {
      accessorKey: "smids",
      header: "SMIDS payé par l'employé",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.smids)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "employer_smids",
      header: "SMIDS payé par l'employeur",
      cell: ({ row }) => {
        if(!row.original.employer_smids) return null;
        return (
        <span className=" text-right ">{formatCurrency(row.original.employer_smids)}</span>
      )},
      meta: { align: "right" },
    },
    {
      accessorKey: "irsa",
      header: "IRSA",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.irsa)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "salaire_imposable",
      header: "Salaire imposable",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.salaire_imposable)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "salaire_impose",
      header: "Salaire imposé",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.salaire_impose)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "overtime_hours",
      header: "Heures supplémentaires",
      meta: { align: "center" },
    },
    {
      accessorKey: "overtime_hours_pay",
      header: "Rénumération des heures supplémentaires",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.overtime_hours_pay)}</span>
      ),
      meta: { align: "right" },
    },
    // {
    //   accessorKey: "allowances",
    //   header: "Indemnité",
    //   cell: ({ row }) => (
    //     <ul className='list-disc pl-4 space-y-2 list-inside dark:text-gray-400 text-outer-space'>
    //       {row.original.allowances.map((allowance) => (
    //         <li key={allowance.label}>
    //             {allowance.label} : {formatCurrency(allowance.amount)}
    //         </li>
    //       ))}
    //     </ul>
    //   ),
    //   meta: { align: "left" },
    // },
    // {
    //   accessorKey: "primes",
    //   header: "Primes",
    //   cell: ({ row }) => (
    //     <ul className='list-disc pl-4 space-y-2 list-inside dark:text-gray-400 text-outer-space'>
    //       {row.original.primes.map((prime) => (
    //         <li key={prime.label}>
    //             {prime.label} : {formatCurrency(prime.amount)}
    //         </li>
    //       ))}
    //     </ul>
    //   ),
    //   meta: { align: "left" },
    // },
    {
      accessorKey: "net_salary",
      header: "Salaire net",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.net_salary)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "take_home_pay",
      header: "Salaire net à payer",
      cell: ({ row }) => (
        <span className=" text-right ">{formatCurrency(row.original.take_home_pay)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "payment_status",
      header: "Statut du paiement",
      cell: ({ row }) => (
        <StatusBadge status={row.original.payment_status}/>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "payment_methods",
      header: "Méthode de paiement",
      meta: { align: "left" },
    },
    {
      accessorKey: "payroll_updated_at",
      header: "Date de modification",
      cell: ({row}) => (
        <span>{format(row.original.payroll_updated_at, "PPP", {locale: fr})}</span>
      ),
      meta: { align: "right" },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => <ActionPayroll payroll={row.original} />,
    },
]


export const extendedColumns: ColumnDef<PayrollRow>[] = columns.map((col) => {
  // check if col has accessorKey
  if ("accessorKey" in col && col.accessorKey === "employeeName") {
    return {
      ...col,
      header: "Mois",
      cell: ({ row }) => {
        const period = new Date(row.original.period);
        return <span>{format(period, "LLLL yyyy", {locale: fr})}</span>; // display month/year
      },
    };
  }

  if (col.id === "actions") {
    return {
      ...col,
      cell: ({ row }) => <ActionsForEmployee payroll={row.original} />,
    };
  }

  return col;
});

