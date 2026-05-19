import { useNavigate } from "react-router-dom";
import { AuthForm } from "../components/auth/AuthForm";
import { signUp } from "../services/auth";

export const SignUpPage = () => {
  const navigate = useNavigate();

  return (
    <AuthForm
      title="Criar conta"
      submitLabel="Cadastrar"
      alternateLabel="Já tenho conta"
      alternatePath="/login"
      onSubmit={async (email, password) => {
        await signUp(email, password);
        navigate("/connections");
      }}
    />
  );
};
