import { createBrowserRouter, Navigate } from 'react-router-dom';
import { List } from '../pages/checklist/List';

const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navigate to="/checklist" />,
    },
    {
      path: "checklist",
      element: <List />,
    },
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
