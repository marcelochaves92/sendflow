import { TableCell, TableSortLabel } from "@mui/material";
import type { SortOrder } from "../../hooks/useTableSort";

interface SortableTableCellProps {
  label: string;
  active: boolean;
  direction: SortOrder;
  onSort: () => void;
  align?: "left" | "right" | "center";
}

export const SortableTableCell = ({
  label,
  active,
  direction,
  onSort,
  align = "left",
}: SortableTableCellProps) => (
  <TableCell align={align} sortDirection={active ? direction : false}>
    <TableSortLabel active={active} direction={direction} onClick={onSort}>
      {label}
    </TableSortLabel>
  </TableCell>
);
