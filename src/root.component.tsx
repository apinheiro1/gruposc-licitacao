import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "gruposc-ui";
import { RouterProvider } from "react-router";
import appRouter from "./routes/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NotificationProvider } from "./contexts/NotificationContext";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();
const toastCloseButton: boolean = false;
const toastAutoClose: number = 3000;
const toastlimit: number = 1;

export default function Root() {
  return (
    <ThemeProvider>
      <ToastContainer
        hideProgressBar
        pauseOnHover
        position="top-center"
        closeButton={toastCloseButton}
        autoClose={toastAutoClose}
        limit={toastlimit}
      />
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={appRouter} />
        </QueryClientProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
