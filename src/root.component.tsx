import { ThemeProvider } from "gruposc-ui";
import { RouterProvider } from "react-router-dom";
import appRouter from "./routes/routes";

export default function Root() {
  return <ThemeProvider>{<RouterProvider router={appRouter} />}</ThemeProvider>;
}