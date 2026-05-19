import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useEffect, useState, type FormEvent } from "react";
import {
  formatPhoneInput,
  isValidPhone,
  sanitizePhoneInput,
} from "../../lib/phone";
import type { Contact, ContactInput } from "../../types";

interface ContactDialogProps {
  open: boolean;
  contact?: Contact | null;
  onClose: () => void;
  onSave: (input: ContactInput) => Promise<void>;
}

export const ContactDialog = ({
  open,
  contact,
  onClose,
  onSave,
}: ContactDialogProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(contact?.name ?? "");
    setPhone(sanitizePhoneInput(contact?.phone ?? ""));
    setError(null);
  }, [contact, open]);

  const handlePhoneChange = (value: string) => {
    setPhone(sanitizePhoneInput(value));
    setError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Informe o nome do contato");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("Telefone inválido (10 ou 11 dígitos)");
      return;
    }

    setLoading(true);
    try {
      await onSave({ name: name.trim(), phone });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>{contact ? "Editar contato" : "Novo contato"}</DialogTitle>
        <DialogContent className="flex flex-col gap-4">
          <TextField
            label="Nome"
            fullWidth
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Telefone"
            fullWidth
            required
            type="tel"
            value={formatPhoneInput(phone)}
            onChange={(e) => handlePhoneChange(e.target.value)}
            onPaste={(e) => {
              e.preventDefault();
              handlePhoneChange(e.clipboardData.getData("text"));
            }}
            placeholder="(11) 99999-9999"
            error={!!error}
            slotProps={{
              htmlInput: {
                inputMode: "numeric",
                maxLength: 16,
              },
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="error" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="success"
            disabled={loading}
          >
            Salvar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
