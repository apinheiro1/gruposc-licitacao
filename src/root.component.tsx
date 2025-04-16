import { ThemeProvider } from "gruposc-ui";
import { RouterProvider } from "react-router";
import appRouter from "./routes/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NotificationProvider } from "./contexts/NotificationContext";

const queryClient = new QueryClient();

export default function Root() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={appRouter} />
        </QueryClientProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
