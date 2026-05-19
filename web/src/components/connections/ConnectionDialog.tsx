import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useEffect, useState, type FormEvent } from "react";
import type { Connection, ConnectionInput } from "../../types";

interface ConnectionDialogProps {
  open: boolean;
  connection?: Connection | null;
  onClose: () => void;
  onSave: (input: ConnectionInput) => Promise<void>;
}

export const ConnectionDialog = ({
  open,
  connection,
  onClose,
  onSave,
}: ConnectionDialogProps) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(connection?.name ?? "");
  }, [connection, open]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await onSave({ name: name.trim() });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {connection ? "Editar conexão" : "Nova conexão"}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nome"
            fullWidth
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button variant="contained" color="error" onClick={onClose}>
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
