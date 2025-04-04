import { createBrowserRouter, Navigate } from 'react-router-dom';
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
