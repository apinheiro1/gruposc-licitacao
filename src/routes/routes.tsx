import { createBrowserRouter, Navigate } from 'react-router';
import { ChecklistList } from '../pages/licitacao/checklist/list/ChecklistList';
import ChecklistForm from '@/pages/licitacao/checklist/form/ChecklistForm';
import { AprovarEmpenhoList } from '@/pages/licitacao/empenho/aprovarEmpenho/list/AprovarEmpenhoList';
import { NovoEmpenhoDeLicitacao } from '@/pages/licitacao/empenho/empenhoDeLicitacao/form/NovoEmpenho';
import { EmpenhoDeLicitacaoList } from '@/pages/licitacao/empenho/empenhoDeLicitacao/list/EmpenhoDeLicitacaoList';
import { ImportacaoDadosAdicionaisItensList } from '@/pages/licitacao/importacaoDadosAdicionaisItens/list/ImportacaoDadosAdicionaisItensList'
import { OrdemCompraList } from '@/pages/licitacao/relatorios/ordemcompra/list/OrdemCompraList';
import { LogEmpenhoList } from '../pages/licitacao/relatorios/logempenho/list/LogEmpenhoList';
import { LicitacaoList } from '../pages/licitacao/relatorios/licitacoes/list/LicitacaoList';
import { ConcorrenteList } from '../pages/licitacao/importacao/concorrentes/list/ConcorrentesList';
import { ProdutosConcorrenteList } from '../pages/licitacao/importacao/produtosConcorrentes/list/ProdutosConcorrentesList';
import { ProdutosConcorrentesForm } from '../pages/licitacao/importacao/produtosConcorrentes/form/ProdutosConcorrentesForm';
import { ConcorrentesForm } from '../pages/licitacao/importacao/concorrentes/form/ConcorrentesForm';
import { AnalistaForm } from '../pages/licitacao/cadastro/analista/form/AnalistaForm';
import { AnalistaList } from '../pages/licitacao/cadastro/analista/list/AnalistaList';
import { ProcessoList } from '../pages/licitacao/cadastro/processo/list/ProcessoList';
import { ProcessoForm } from '../pages/licitacao/cadastro/processo/form/ProcessoForm';
import { SignatarioForm } from '../pages/licitacao/cadastro/signatario/form/SignatarioForm';
import { SignatarioList } from '../pages/licitacao/cadastro/signatario/list/SignatarioList';
import { DadosLojaList } from '../pages/licitacao/cadastro/dadosLoja/list/DadosLojaList';
import { DadosLojaForm } from '../pages/licitacao/cadastro/dadosLoja/form/DadosLojaForm';
import { ContratoList } from '../pages/licitacao/contrato/list/ContratoList';
import { PropostaList } from '../pages/licitacao/proposta/list/PropostaList';
import { PropostaNovoList } from '../pages/licitacao/proposta/list/PropostaNovoList';
import PropostaForm from '@/pages/licitacao/proposta/form/PropostaForm';
import { AprovadoresContrato } from '@/pages/licitacao/aprovadores/contrato/AprovadoresContrato'
import { AprovadoresEmpenho } from '@/pages/licitacao/aprovadores/empenho/AprovadoresEmpenho'
import ContratoForm from '@/pages/licitacao/contrato/form/ContratoForm';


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
            element: <OrdemCompraList />,
        },
        {
            path: "/logempenho",
            element: <LogEmpenhoList />,
        },
        {
            path: "/importacao-Concorrentes",
            element: <ConcorrenteList />,
        },
        {
            path: "/empenho/novo",
            element: <NovoEmpenhoDeLicitacao />,
        },

        {
            path: "/importacao-Produtos-Concorrentes",
            element: <ProdutosConcorrenteList />,
        },
        {
            path: "/importacao-Produtos-Concorrentes/edit",
            element: <ProdutosConcorrentesForm />,
        },
        {
            path: "/importacao-Produtos-Concorrentes/novo",
            element: <ProdutosConcorrentesForm />,
        },
        {
            path: "/importacao-Concorrentes/edit",
            element: <ConcorrentesForm />,
        },
        {
            path: "/importacao-Concorrentes/novo",
            element: <ConcorrentesForm />,
        },
        {
            path: "/importacao-Concorrentes/novo",
            element: <ConcorrentesForm />,
        },
        {
            path: "/analistaresponsavel",
            element: <AnalistaList />,
        },
        {
            path: "/analistaresponsavel/novo",
            element: <AnalistaForm />,
        },


        {
            path: "/analistaresponsavel/edit",
            element: <AnalistaForm />,
        },

        {
            path: "/responsavelprocesso",
            element: <ProcessoList />,
        },


        {
            path: "/responsavelprocesso/novo",
            element: <ProcessoForm />,
        },


        {
            path: "/responsavelprocesso/edit",
            element: <ProcessoForm />,
        },


        {
            path: "/signatarioproposta",
            element: <SignatarioList />,
        },


        {
            path: "/signatarioproposta/novo",
            element: <SignatarioForm />,
        },


        {
            path: "/signatarioproposta/edit",
            element: <SignatarioForm />,
        },

        {
            path: "/contrato",
            element: <ContratoList />,
        },

        {
            path: "/Relatorio-licitacoes",
            element: <LicitacaoList />,
        },
        {
            path: "/empenho/novo",
            element: <NovoEmpenhoDeLicitacao />,
        },
        {
            path: "/importacao-dados-adicionais-itens",
            element: <ImportacaoDadosAdicionaisItensList />,
        },

        {
            path: "/dadosloja",
            element: <DadosLojaList />,
        },

        {
            path: "/dadosloja/edit",
            element: <DadosLojaForm />,
        },

        {
            path: "/proposta",
            element: <PropostaList />,
        },

        {
            path: "/proposta/edit",
            element: <PropostaForm />,
        },

        {
            path: "/proposta/:id/edit",
            element: <PropostaForm />,
        },
        {
            path: "/aprovadores/contrato",
            element: <AprovadoresContrato/>,
        },
        {
            path: "/aprovadores/empenho",
            element: <AprovadoresEmpenho/>,
        },

        {
            path: "/proposta/novo",
            element: <PropostaNovoList />,
        },

        {
            path: "/contrato/novo",
            element: <ContratoForm />,
        },

        {
            path: "/contrato/:id/edit",
            element: <ContratoForm />,
        }


    ],
    {
        basename: "/licitacao",
    }
);


export default appRouter;
