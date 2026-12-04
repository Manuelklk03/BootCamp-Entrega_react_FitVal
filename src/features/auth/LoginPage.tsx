import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useLazyGetMeQuery } from "../../app/api";
import { useAppDispatch } from "../../app/hooks";
import { login } from "./authService";
import { loggedIn, loggedOut } from "./authSlice";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [getMe] = useLazyGetMeQuery();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Escribe el correo y la contraseña.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const token = await login(email.trim(), password);
      dispatch(loggedIn(token));

      try {
        const user = await getMe(token, true).unwrap();
        navigate(user.role === "staff" ? "/staff" : "/classes", { replace: true });
      } catch {
        dispatch(loggedOut());
        setError("No se ha podido recuperar la sesión.");
      }
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "No se ha podido iniciar sesión.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Entrar</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label htmlFor="email">Correo</label>
      <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <label htmlFor="password">Contraseña</label>
      <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</button>
      <p>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
    </form>
  );
}
