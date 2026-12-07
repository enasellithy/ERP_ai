import { cn } from "@/lib/utils";

export interface DataTableProps<T> {
  columns: { key: string; label: string }[];
  data: T[];
  loading?: boolean;
  onRowAction?: (action: string, row: T) => void;
  rowActions?: { label: string; action: string; color?: string }[];
  emptyMessage?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  loading,
  onRowAction,
  rowActions = [],
  emptyMessage = "No records found.",
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8 text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center py-8 text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted text-muted-foreground">
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 font-medium">
                {col.label}
              </th>
            ))}
            {rowActions.length > 0 && (
              <th className="text-right px-4 py-3 font-medium w-32">Actions</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((row) => (
            <tr key={String(row.id)} className="border-b hover:bg-muted/50">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3">
                  {String(row[col.key] ?? "")}
                </td>
              ))}
              {rowActions.length > 0 && (
                <td className="px-4 py-3 text-right space-x-2">
                  {rowActions.map((action) => (
                    <button
                      key={action.action}
                      onClick={() => onRowAction?.(action.action, row)}
                      className={cn(
                        "text-xs px-3 py-1 rounded font-medium transition-colors",
                        action.color === "danger"
                          ? "bg-red-500 hover:bg-red-600 text-white"
                          : action.color === "warning"
                            ? "bg-amber-500 hover:bg-amber-600 text-white"
                            : "bg-primary hover:bg-primary/90 text-white"
                      )}
                    >
                      {action.label}
                    </button>
                  ))}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
