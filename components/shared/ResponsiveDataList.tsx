"use client"

import * as React from "react"
import { cn } from "cn"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { formatPaise, formatOrderId } from "@/lib/format"

export interface ResponsiveDataColumn<T> {
  key: string
  label: string
  render?: (row: T) => React.ReactNode
  className?: string
  headClassName?: string
}

export interface ResponsiveDataListProps<T> {
  data?: T[]
  rows?: T[]
  columns?: ResponsiveDataColumn<T>[]
  getRowId?: (row: T) => string
  detailHref?: (row: T) => string
  detailLabel?: string
  onDetail?: (row: T) => void
  empty?: React.ReactNode
  className?: string
  tableClassName?: string
}

const defaultColumns: ResponsiveDataColumn<Record<string, unknown>>[] = [
  {
    key: "id",
    label: "Order ID",
    render: (row) => (
      <span className="font-mono tabular-nums">
        {formatOrderId((row?.id ?? row?.orderId) as string | null | undefined)}
      </span>
    ),
  },
  {
    key: "description",
    label: "Item",
    render: (row) => (row?.description ?? row?.item ?? row?.name ?? "—") as React.ReactNode,
  },
  {
    key: "amount",
    label: "Amount",
    render: (row) =>
      formatPaise(
        (row?.amountPaise ?? row?.amount ?? row?.totalPaise ?? row?.total) as number | null | undefined
      ),
    className: "font-mono tabular-nums",
  },
  {
    key: "verdict",
    label: "Policy verdict",
    render: (row) => (row?.verdict ?? row?.policyVerdict ?? "—") as React.ReactNode,
  },
  {
    key: "paymentStatus",
    label: "Payment status",
    render: (row) => (row?.paymentStatus ?? row?.payment ?? "—") as React.ReactNode,
  },
  {
    key: "receiptStatus",
    label: "Receipt status",
    render: (row) => (row?.receiptStatus ?? row?.receipt ?? "—") as React.ReactNode,
  },
]

function ResponsiveDataList<T>(props: ResponsiveDataListProps<T>) {
  const {
    data,
    rows,
    columns,
    getRowId,
    detailHref,
    detailLabel = "View details",
    onDetail,
    empty,
    className,
    tableClassName,
  } = props

  const items = data ?? rows ?? []
  const cols =
    columns && columns.length > 0 ? columns : (defaultColumns as ResponsiveDataColumn<T>[])

  if (items.length === 0) {
    return (
      <div className={cn("w-full", className)}>
        {empty ?? <p className="py-8 text-center text-sm text-muted-foreground">No records.</p>}
      </div>
    )
  }

  return (
    <div className={cn("w-full", className)}>
      <Table className={cn("table-cards", tableClassName)}>
        <TableHeader>
          <TableRow>
            {cols.map((col) => (
              <TableHead key={col.key} className={col.headClassName}>
                {col.label}
              </TableHead>
            ))}
            {detailHref || onDetail ? <TableHead className="text-right">Actions</TableHead> : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((row, index) => {
            const id = getRowId ? getRowId(row) : String((row as Record<string, unknown>)?.id ?? index)
            return (
              <TableRow key={id}>
                {cols.map((col) => (
                  <TableCell key={col.key} data-label={col.label} className={col.className}>
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)?.[col.key] ?? "—")}
                  </TableCell>
                ))}
                {detailHref || onDetail ? (
                  <TableCell data-label="Actions" className="text-right">
                    {detailHref ? (
                      <a
                        href={detailHref(row)}
                        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                      >
                        {detailLabel}
                      </a>
                    ) : (
                      <Button variant="ghost" size="sm" onClick={() => onDetail?.(row)}>
                        {detailLabel}
                      </Button>
                    )}
                  </TableCell>
                ) : null}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export { ResponsiveDataList }
export default ResponsiveDataList