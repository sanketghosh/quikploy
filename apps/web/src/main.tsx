import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/index.css";

// components
import App from "@/App.tsx";
import { Toaster } from "@/components/ui/sonner";
import { QueryContextProvider, ThemeProvider } from "@/providers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryContextProvider>
        <App />
        <Toaster />
      </QueryContextProvider>
    </ThemeProvider>
  </StrictMode>,
);
