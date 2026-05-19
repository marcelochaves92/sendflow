import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { ProtectedRoute } from "../components/layout/ProtectedRoute";
import { ConnectionDetailPage } from "../pages/ConnectionDetailPage";
import { ConnectionsPage } from "../pages/ConnectionsPage";
import { LoginPage } from "../pages/LoginPage";
import { SignUpPage } from "../pages/SignUpPage";
import { useAuth } from "../hooks/useAuth";

const PublicOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (user) return <Navigate to="/connections" replace />;

  return <>{children}</>;
};

export const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicOnlyRoute>
            <SignUpPage />
          </PublicOnlyRoute>
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/connections" element={<ConnectionsPage />} />
          <Route
            path="/connections/:connectionId"
            element={<ConnectionDetailPage />}
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/connections" replace />} />
    </Routes>
  </BrowserRouter>
);
