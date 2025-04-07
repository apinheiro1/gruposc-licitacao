import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';

const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navigate to="/checklist" />,
    },
    {
      path: "checklist",
      element: <ChecklistList />,
    },
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
