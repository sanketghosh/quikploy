import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <main className="font-geist-sans flex min-h-screen items-center justify-center p-4">
      <Outlet />
    </main>
  );
}
