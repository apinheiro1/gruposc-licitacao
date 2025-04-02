import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Page1, Page2 } from '../pages';

const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navigate to="/checklists" />,
    },
    {
      path: "checklists",
      element: <Page1 />,
    },
    {
      path: "page1",
      element: <Page1 />,
    },
    {
      path: "/page1/:id",
      element: <Page1 />,
    },
    {
      path: "/page2",
      element: <Page2 />,
    },
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
