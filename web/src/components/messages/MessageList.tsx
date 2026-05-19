import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Skeleton,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useEffect, useMemo, useState } from "react";
import { useTableSort } from "../../hooks/useTableSort";
import { useToast } from "../../context/ToastContext";
import type { Contact, Message, MessageInput, MessageStatus } from "../../types";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { SortableTableCell } from "../shared/SortableTableCell";
import { MessageDialog } from "./MessageDialog";

interface MessageListProps {
  messages: Message[];
  contacts: Contact[];
  loading: boolean;
  status: MessageStatus;
  onStatusChange: (status: MessageStatus) => void;
  onAdd: (input: MessageInput) => Promise<void>;
  onUpdate: (id: string, input: MessageInput) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

const formatDate = (date: Date | null) =>
  date ? format(date, "dd/MM/yyyy HH:mm", { locale: ptBR }) : "—";

export const MessageList = ({
  messages,
  contacts,
  loading,
  status,
  onStatusChange,
  onAdd,
  onUpdate,
  onRemove,
}: MessageListProps) => {
  const { showToast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Message | null>(null);
  const [deleting, setDeleting] = useState<Message | null>(null);

  const contactMap = useMemo(
    () => new Map(contacts.map((contact) => [contact.id, contact.name])),
    [contacts],
  );

  const sortGetters = useMemo(
    () => ({
      body: (message: Message) => message.body,
      contacts: (message: Message) =>
        message.contactIds
          .map((id) => contactMap.get(id) ?? "")
          .sort((a, b) => a.localeCompare(b, "pt-BR"))
          .join(", "),
      date: (message: Message) =>
        status === "scheduled" ? message.scheduledAt : message.sentAt,
    }),
    [contactMap, status],
  );

  const { sortedItems, sortField, sortOrder, handleSort, setSortField, setSortOrder } =
    useTableSort(messages, sortGetters, "date", "desc");

  useEffect(() => {
    setSortField("date");
    setSortOrder(status === "scheduled" ? "asc" : "desc");
  }, [status, setSortField, setSortOrder]);

  const dateColumnLabel =
    status === "scheduled" ? "Agendado para" : "Enviado em";

  const handleSave = async (input: MessageInput) => {
    try {
      if (editing) {
        await onUpdate(editing.id, input);
        showToast("Mensagem atualizada");
      } else {
        await onAdd(input);
        showToast(input.schedule ? "Mensagem agendada" : "Mensagem enviada");
      }
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao salvar mensagem",
        "error",
      );
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await onRemove(deleting.id);
      showToast("Mensagem excluída");
      setDeleting(null);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Erro ao excluir mensagem",
        "error",
      );
    }
  };

  const tabIndex = status === "sent" ? 0 : 1;

  return (
    <Box>
      <Tabs
        value={tabIndex}
        onChange={(_, value) =>
          onStatusChange(value === 0 ? "sent" : "scheduled")
        }
        className="mb-4"
      >
        <Tab label="Enviadas" />
        <Tab label="Agendadas" />
      </Tabs>

      <Box className="mb-4 flex justify-end">
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
          disabled={contacts.length === 0}
        >
          Nova mensagem
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <SortableTableCell
                label="Mensagem"
                active={sortField === "body"}
                direction={sortOrder}
                onSort={() => handleSort("body")}
              />
              <SortableTableCell
                label="Contatos"
                active={sortField === "contacts"}
                direction={sortOrder}
                onSort={() => handleSort("contacts")}
              />
              <SortableTableCell
                label={dateColumnLabel}
                active={sortField === "date"}
                direction={sortOrder}
                onSort={() => handleSort("date")}
              />
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading &&
              Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell colSpan={4}>
                    <Skeleton />
                  </TableCell>
                </TableRow>
              ))}
            {!loading && messages.length === 0 && (
              <TableRow>
                <TableCell colSpan={4}>
                  <Typography color="text.secondary" className="py-4 text-center">
                    {status === "sent"
                      ? "Nenhuma mensagem enviada"
                      : "Nenhuma mensagem agendada"}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              sortedItems.map((message) => (
                <TableRow key={message.id} hover>
                  <TableCell sx={{ maxWidth: 280 }}>
                    <Typography variant="body2" noWrap title={message.body}>
                      {message.body}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box className="flex flex-wrap gap-1">
                      {message.contactIds.map((id) => (
                        <Chip
                          key={id}
                          label={contactMap.get(id) ?? id}
                          size="small"
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    {status === "scheduled"
                      ? formatDate(message.scheduledAt)
                      : formatDate(message.sentAt)}
                  </TableCell>
                  <TableCell align="right">
                    {status === "scheduled" && (
                      <IconButton
                        size="small"
                        onClick={() => {
                          setEditing(message);
                          setDialogOpen(true);
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    )}
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleting(message)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <MessageDialog
        open={dialogOpen}
        message={editing}
        contacts={contacts}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Excluir mensagem"
        message="Deseja excluir esta mensagem?"
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      />
    </Box>
  );
};
