import { useNavigate } from "react-router-dom";
import { AuthForm } from "../components/auth/AuthForm";
import { signIn } from "../services/auth";

export const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <AuthForm
      title="Entrar"
      submitLabel="Entrar"
      alternateLabel="Criar conta"
      alternatePath="/signup"
      onSubmit={async (email, password) => {
        await signIn(email, password);
        navigate("/connections");
      }}
    />
  );
};
