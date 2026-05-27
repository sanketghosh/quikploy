import { Header } from "@/components/shared/header";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <main className="font-geist-sans">
      <Header />
      <div className="min-h-[calc(100vh-64px)]">
        <div className="mx-auto max-w-450 px-6 py-4">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
