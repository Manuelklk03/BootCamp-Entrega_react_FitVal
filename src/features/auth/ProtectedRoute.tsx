import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../app/hooks";
import type { User } from "../../app/types";
import { Loading } from "../../components/ui/Loading";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role: User["role"];
};

export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const token = useAppSelector((state) => state.auth.token);
  const { user, isFetching, isError } = useCurrentUser();

  if (!token || isError) {
    return <Navigate to="/login" replace />;
  }

  if (isFetching && !user) {
    return <Loading text="Comprobando sesión..." />;
  }

  if (user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
