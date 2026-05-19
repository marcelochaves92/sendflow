import {
  Alert,
  Box,
  Button,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState, type FormEvent } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Logo } from "../brand/Logo";

interface AuthFormProps {
  title: string;
  submitLabel: string;
  alternateLabel: string;
  alternatePath: string;
  onSubmit: (email: string, password: string) => Promise<void>;
}

export const AuthForm = ({
  title,
  submitLabel,
  alternateLabel,
  alternatePath,
  onSubmit,
}: AuthFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await onSubmit(email, password);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Não foi possível autenticar",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      className="flex min-h-screen items-center justify-center p-4"
      sx={{ bgcolor: "background.default" }}
    >
      <Paper elevation={4} className="w-full max-w-md p-8">
        <Box
          className="mb-6 flex justify-center rounded-xl px-6 py-4"
          sx={{
            bgcolor: "background.default",
            
          }}
        >
          <Logo height={44} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 700, textAlign: "center" }} gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="text-center">
          Broadcast SaaS — gerencie conexões, contatos e mensagens
        </Typography>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4 my-4">
          <TextField
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            autoComplete="email"
          />
          <TextField
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            autoComplete="current-password"
            slotProps={{ htmlInput: { minLength: 6 } }}
          />
          <Button type="submit" variant="contained" size="large" disabled={loading}>
            {loading ? "Aguarde..." : submitLabel}
          </Button>
        </Box>

        <Typography variant="body2" className="mt-6 text-center">
          <Link component={RouterLink} to={alternatePath}>
            {alternateLabel}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};
