import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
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
import { useTableSort } from "../../hooks/useTableSort";
import { useToast } from "../../context/ToastContext";
import { formatPhoneDisplay } from "../../lib/phone";
import type { Contact } from "../../types";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { SortableTableCell } from "../shared/SortableTableCell";
import { ContactDialog } from "./ContactDialog";

interface ContactListProps {
  contacts: Contact[];
  loading: boolean;
  onAdd: (input: { name: string; phone: string }) => Promise<void>;
  onUpdate: (id: string, input: { name: string; phone: string }) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export const ContactList = ({
  contacts,
  loading,
  onAdd,
  onUpdate,
  onRemove,
}: ContactListProps) => {
  const { showToast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [deleting, setDeleting] = useState<Contact | null>(null);

  const sortGetters = useMemo(
    () => ({
      name: (contact: Contact) => contact.name,
      phone: (contact: Contact) => contact.phone,
    }),
    [],
  );

  const { sortedItems, sortField, sortOrder, handleSort } = useTableSort(
    contacts,
    sortGetters,
    "name",
  );

  const handleSave = async (input: { name: string; phone: string }) => {
    try {
      if (editing) {
        await onUpdate(editing.id, input);
        showToast("Contato atualizado");
      } else {
        await onAdd(input);
        showToast("Contato criado");
      }
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao salvar contato",
        "error",
      );
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await onRemove(deleting.id);
      showToast("Contato excluído");
      setDeleting(null);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao excluir contato",
        "error",
      );
    }
  };

  return (
    <Box>
      <Box className="mb-4 flex justify-end">
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Novo contato
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <SortableTableCell
                label="Nome"
                active={sortField === "name"}
                direction={sortOrder}
                onSort={() => handleSort("name")}
              />
              <SortableTableCell
                label="Telefone"
                active={sortField === "phone"}
                direction={sortOrder}
                onSort={() => handleSort("phone")}
              />
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading &&
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={3}>
                    <Skeleton />
                  </TableCell>
                </TableRow>
              ))}
            {!loading && contacts.length === 0 && (
              <TableRow>
                <TableCell colSpan={3}>
                  <Typography color="text.secondary" className="py-4 text-center">
                    Nenhum contato nesta conexão
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              sortedItems.map((contact) => (
                <TableRow key={contact.id} hover>
                  <TableCell>{contact.name}</TableCell>
                  <TableCell>{formatPhoneDisplay(contact.phone)}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => {
                        setEditing(contact);
                        setDialogOpen(true);
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleting(contact)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ContactDialog
        open={dialogOpen}
        contact={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Excluir contato"
        message={`Deseja excluir "${deleting?.name}"?`}
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      />
    </Box>
  );
};
