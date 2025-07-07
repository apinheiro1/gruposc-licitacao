import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';
import { AprovarEmpenhoList } from '@/pages/licitacao/empenho/aprovarEmpenho/list/AprovarEmpenhoList';
import { NovoEmpenhoDeLicitacao } from '@/pages/licitacao/empenho/empenhoDeLicitacao/form/NovoEmpenho';
import { EmpenhoDeLicitacaoList } from '@/pages/licitacao/empenho/empenhoDeLicitacao/list/EmpenhoDeLicitacaoList';
import { ImportacaoDadosAdicionaisItensList } from '@/pages/licitacao/importacaoDadosAdicionaisItens/list/ImportacaoDadosAdicionaisItensList'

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
      path: "/empenho/novo",
      element: <NovoEmpenhoDeLicitacao />,
    },
    {
      path: "/importacao-dados-adicionais-itens",
      element: <ImportacaoDadosAdicionaisItensList />,
    }
  ],
  {
    basename: "/licitacao",
  }
);


export default appRouter;
