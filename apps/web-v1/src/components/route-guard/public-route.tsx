// packages
import { type JSX } from "react";
import { Navigate } from "react-router-dom";

// local modules
import { useSessionStore } from "@/hooks/use-session-store";

export function PublicRoute({ children }: { children: JSX.Element }) {
  const { session, loading } = useSessionStore();

  if (loading) return null;

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
