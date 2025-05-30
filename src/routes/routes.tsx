import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';
import { AprovarEmpenhoList } from '@/pages/licitacao/aprovarEmpenho/list/AprovarEmpenhoList';

const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navigate to="/checklist" />,
    },
    {
      path: "/checklist",
      element: <ChecklistList />,
    },
    {
      path: "/checklist/novo",
      element: <ChecklistForm />,
    },
    {
      path: "/checklist/:id/edit",
      element: <ChecklistForm />,
    },
    {
      path: "/aprovar-empenho",
      element: <AprovarEmpenhoList />,
    },
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
