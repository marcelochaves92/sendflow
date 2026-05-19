import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { addMinutes, format, isAfter } from "date-fns";
import { useEffect, useState, type FormEvent } from "react";
import type { Contact, Message, MessageInput } from "../../types";

interface MessageDialogProps {
  open: boolean;
  message?: Message | null;
  contacts: Contact[];
  onClose: () => void;
  onSave: (input: MessageInput) => Promise<void>;
}

const toDateTimeLocal = (date: Date) => format(date, "yyyy-MM-dd'T'HH:mm");

export const MessageDialog = ({
  open,
  message,
  contacts,
  onClose,
  onSave,
}: MessageDialogProps) => {
  const [body, setBody] = useState("");
  const [contactIds, setContactIds] = useState<string[]>([]);
  const [schedule, setSchedule] = useState(false);
  const [scheduledAt, setScheduledAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setBody(message?.body ?? "");
    setContactIds(message?.contactIds ?? []);
    setSchedule(message?.status === "scheduled");
    setScheduledAt(
      message?.scheduledAt
        ? toDateTimeLocal(message.scheduledAt)
        : toDateTimeLocal(addMinutes(new Date(), 5)),
    );
    setError(null);
  }, [message, open]);

  const handleContactChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setContactIds(typeof value === "string" ? value.split(",") : value);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!body.trim()) {
      setError("Informe o conteúdo da mensagem");
      return;
    }
    if (contactIds.length === 0) {
      setError("Selecione ao menos um contato");
      return;
    }

    let scheduledDate: Date | null = null;
    if (schedule) {
      scheduledDate = new Date(scheduledAt);
      if (!isAfter(scheduledDate, new Date())) {
        setError("A data de agendamento deve ser no futuro");
        return;
      }
    }

    setLoading(true);
    try {
      await onSave({
        body: body.trim(),
        contactIds,
        schedule,
        scheduledAt: scheduledDate,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {message ? "Editar mensagem" : "Nova mensagem"}
        </DialogTitle>
        <DialogContent className="flex flex-col gap-4">
          <Box>
            <Typography
              component="label"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1, display: "block", fontWeight: 500 }}
            >
              Mensagem *
            </Typography>
            <TextField
              multiline
              minRows={3}
              fullWidth
              required
              placeholder="Digite sua mensagem..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              slotProps={{ input: { "aria-label": "Mensagem" } }}
            />
          </Box>

          <FormControl fullWidth required error={!!error && contactIds.length === 0}>
            <InputLabel>Contatos</InputLabel>
            <Select
              multiple
              value={contactIds}
              onChange={handleContactChange}
              input={<OutlinedInput label="Contatos" />}
              renderValue={(selected) =>
                contacts
                  .filter((c) => selected.includes(c.id))
                  .map((c) => c.name)
                  .join(", ")
              }
              disabled={contacts.length === 0}
            >
              {contacts.map((contact) => (
                <MenuItem key={contact.id} value={contact.id}>
                  <Checkbox checked={contactIds.includes(contact.id)} />
                  <ListItemText
                    primary={contact.name}
                    secondary={contact.phone}
                  />
                </MenuItem>
              ))}
            </Select>
            {contacts.length === 0 && (
              <FormHelperText>
                Cadastre contatos antes de enviar mensagens
              </FormHelperText>
            )}
          </FormControl>

          <FormControlLabel
            control={
              <Checkbox
                checked={schedule}
                onChange={(e) => setSchedule(e.target.checked)}
              />
            }
            label="Agendar envio"
          />

          {schedule && (
            <TextField
              label="Data e hora"
              type="datetime-local"
              fullWidth
              required
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          )}

          {error && <FormHelperText error>{error}</FormHelperText>}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" color="error" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="success"
            disabled={loading || contacts.length === 0}
          >
            {schedule ? "Agendar" : "Enviar "}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
