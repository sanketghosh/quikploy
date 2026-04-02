import { createBrowserRouter, RouterProvider } from "react-router-dom";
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
import { PublicRoute } from "./components/route-guard/public-route";
import { ProtectedRoute } from "./components/route-guard/protected-route";
import { useSessionStore } from "./hooks/use-session-store";
import { useEffect } from "react";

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
