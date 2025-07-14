import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';
import { AprovarEmpenhoList } from '@/pages/licitacao/empenho/aprovarEmpenho/list/AprovarEmpenhoList';
import { EmpenhoDeLicitacaoList } from '@/pages/licitacao/empenho/empenhoDeLicitacao/list/EmpenhoDeLicitacaoList';
import { OrdemCompraList } from '@/pages/licitacao/relatorios/ordemcompra/list/OrdemCompraList';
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
        {
            path: "/empenho",
            element: <EmpenhoDeLicitacaoList />,
        },

        {
            path: "/ordemcompra",
            element: <OrdemCompraList/>,
        },
    ],
    {
        basename: "/licitacao",
    }
);


export default appRouter;
