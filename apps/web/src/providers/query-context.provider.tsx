import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 0,
    },
  },
});

export function QueryContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
