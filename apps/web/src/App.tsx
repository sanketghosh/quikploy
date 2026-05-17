// packages
import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// local modules
import {
  Create,
  Dashboard,
  Deploy,
  Landing,
  Profile,
  SignIn,
  SignUp,
} from "@/pages";
import { AuthLayout, MainLayout } from "@/layouts";
import { useSessionStore } from "@/hooks/use-session-store";

// components
import { PublicRoute } from "@/components/route-guard/public-route";
import { ProtectedRoute } from "@/components/route-guard/protected-route";

export default function App() {
  const fetchSession = useSessionStore((s) => s.fetchSession);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <PublicRoute>
          <AuthLayout />
        </PublicRoute>
      ),
      children: [
        {
          path: "/sign-in",
          element: <SignIn />,
        },
        {
          path: "/sign-up",
          element: <SignUp />,
        },
      ],
    },
    {
      index: true,
      element: (
        <PublicRoute>
          <Landing />
        </PublicRoute>
      ),
    },
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
          path: "/deploy/:id",
          element: <Deploy />,
        },
        {
          path: "/create",
          element: <Create />,
        },
        {
          path: "/profile",
          element: <Profile />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

/**
 Implement logs, make them with the existing stacks. The deployment logs should be visible in frontend in real time. You must persist the logs, store them in db. No need to use any dedicated log storage like clickhouse. Maybe in future or in the next itretation. For now just implement what I said.
 */
