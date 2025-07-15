import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';
import { AprovarEmpenhoList } from '@/pages/licitacao/empenho/aprovarEmpenho/list/AprovarEmpenhoList';
import { NovoEmpenhoDeLicitacao } from '@/pages/licitacao/empenho/empenhoDeLicitacao/form/NovoEmpenho';
import { EmpenhoDeLicitacaoList } from '@/pages/licitacao/empenho/empenhoDeLicitacao/list/EmpenhoDeLicitacaoList';
import { OrdemCompraList } from '@/pages/licitacao/relatorios/ordemcompra/list/OrdemCompraList';
import { LogEmpenhoList } from '../pages/licitacao/relatorios/logempenho/list/LogEmpenhoList';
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


        {
            path: "/logempenho",
            element: <LogEmpenhoList />,
        },
        {
            path: "/empenho/novo",
            element: <NovoEmpenhoDeLicitacao />,
        },
    ],
    {
        basename: "/licitacao",
    }
);


export default appRouter;
