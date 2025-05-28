import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';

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
    {
      path: "/checklist/novo",
      element: <ChecklistForm />,
    },
    {
      path: "checklist/:id/edit",
      element: <ChecklistForm />,
    },
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
