import type { ReactNode } from "react";

export type DataTableColumn = {
  header: ReactNode;
  /** Share of the table width, for example "36%". */
  width: string;
  align?: "left" | "right";
};

const variants = {
  list: {
    table: "",
    head: "px-2 py-3",
    cell: "px-2 py-3.5",
    rowHeader: "font-semibold",
  },
  compact: {
    table: "text-small",
    head: "px-2 py-3",
    cell: "px-2 py-3.5",
    rowHeader: "font-semibold",
  },
  comparison: {
    table: "text-[0.875rem] desktop:text-[1.0625rem]",
    head: "px-2 py-3 desktop:px-3",
    cell: "px-2 py-4 desktop:px-3",
    rowHeader: "font-normal",
  },
};

/** A table whose first column names each row. */
export function DataTable({
  caption,
  columns,
  rows,
  variant = "list",
  emphasizeLastRow = false,
}: {
  /** Says what the table shows. Read by screen readers, not displayed. */
  caption: string;
  columns: DataTableColumn[];
  rows: ReactNode[][];
  variant?: keyof typeof variants;
  /** Makes the last row stand out as the result. */
  emphasizeLastRow?: boolean;
}) {
  const style = variants[variant];
  const align = (index: number) =>
    columns[index]?.align === "right" ? "text-right" : "text-left";

  return (
    <table
      className={`w-full border-separate border-spacing-0 leading-[1.4] tabular-nums ${style.table}`}
    >
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          {columns.map((column, index) => (
            <th
              key={index}
              scope="col"
              style={{ width: column.width }}
              className={`border-b-[1.5px] border-ink font-semibold ${style.head} ${align(index)}`}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody
        className={`[&>tr:last-child>*]:border-b-0 ${emphasizeLastRow ? "[&>tr:last-child>*]:py-5 [&>tr:last-child>td]:font-bold [&>tr:last-child>th]:font-semibold" : ""}`}
      >
        {rows.map(([name, ...cells], rowIndex) => (
          <tr key={rowIndex}>
            <th
              scope="row"
              className={`border-b border-line ${style.rowHeader} ${style.cell} ${align(0)}`}
            >
              {name}
            </th>
            {cells.map((cell, index) => (
              <td
                key={index}
                className={`border-b border-line ${style.cell} ${align(index + 1)}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
