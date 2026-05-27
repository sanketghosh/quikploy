import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import "@quikploy/ui/styles.css";
import { QueryContextProvider } from "./providers/query-context.provider.tsx";
import { Toast } from "@quikploy/ui/kumo";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryContextProvider>
      <Toast.ToastProvider>
        <App />
      </Toast.ToastProvider>
    </QueryContextProvider>
  </StrictMode>,
);
