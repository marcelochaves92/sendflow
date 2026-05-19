import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Alert,
  Box,
  Button,
  IconButton,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTableSort } from "../../hooks/useTableSort";
import { useToast } from "../../context/ToastContext";
import type { Connection } from "../../types";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { SortableTableCell } from "../shared/SortableTableCell";
import { ConnectionDialog } from "./ConnectionDialog";

interface ConnectionListProps {
  connections: Connection[];
  loading: boolean;
  error?: string | null;
  onAdd: (input: { name: string }) => Promise<void>;
  onUpdate: (id: string, input: { name: string }) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export const ConnectionList = ({
  connections,
  loading,
  error,
  onAdd,
  onUpdate,
  onRemove,
}: ConnectionListProps) => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Connection | null>(null);
  const [deleting, setDeleting] = useState<Connection | null>(null);

  const sortGetters = useMemo(
    () => ({
      name: (connection: Connection) => connection.name,
    }),
    [],
  );

  const { sortedItems, sortField, sortOrder, handleSort } = useTableSort(
    connections,
    sortGetters,
    "name",
  );

  const handleSave = async (input: { name: string }) => {
    try {
      if (editing) {
        await onUpdate(editing.id, input);
        showToast("Conexão atualizada");
      } else {
        await onAdd(input);
        showToast("Conexão criada");
      }
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao salvar conexão",
        "error",
      );
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await onRemove(deleting.id);
      showToast("Conexão excluída");
      setDeleting(null);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao excluir conexão",
        "error",
      );
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" className="mb-4">
          {error}
          {" "}
          Se mencionar índice, rode:{" "}
          <code>firebase deploy --only firestore:indexes</code>
        </Alert>
      )}

      <Box className="mb-6 flex items-center justify-between">
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Conexões
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Nova conexão
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <SortableTableCell
                label="Nome"
                active={sortField === "name"}
                direction={sortOrder}
                onSort={() => handleSort("name")}
              />
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading &&
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={2}>
                    <Skeleton />
                  </TableCell>
                </TableRow>
              ))}
            {!loading && connections.length === 0 && (
              <TableRow>
                <TableCell colSpan={2}>
                  <Typography color="text.secondary" className="py-4 text-center">
                    Nenhuma conexão cadastrada
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              sortedItems.map((connection) => (
                <TableRow
                  key={connection.id}
                  hover
                  sx={{ cursor: "pointer" }}
                  onClick={() => navigate(`/connections/${connection.id}`)}
                >
                  <TableCell>{connection.name}</TableCell>
                  <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setEditing(connection);
                        setDialogOpen(true);
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleting(connection)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ConnectionDialog
        open={dialogOpen}
        connection={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Excluir conexão"
        message={`Deseja excluir "${deleting?.name}"? Contatos e mensagens vinculados permanecerão no banco até limpeza manual.`}
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      />
    </Box>
  );
};
