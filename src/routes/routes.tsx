import ChecklistForm from "@/pages/licitacao/checklist/form/ChecklistForm";
import ContratoForm from "@/pages/licitacao/contrato/form/ContratoForm";
import { AprovarEmpenhoList } from "@/pages/licitacao/empenho/aprovarEmpenho/list/AprovarEmpenhoList";
import { EditarEmpenhoDeLicitacao } from "@/pages/licitacao/empenho/empenhoDeLicitacao/form/EditarEmpenho";
import { NovoEmpenhoDeLicitacao } from "@/pages/licitacao/empenho/empenhoDeLicitacao/form/NovoEmpenho";
import { EmpenhoDeLicitacaoList } from "@/pages/licitacao/empenho/empenhoDeLicitacao/list/EmpenhoDeLicitacaoList";
import { ImportacaoDadosAdicionaisItensList } from "@/pages/licitacao/importacaoDadosAdicionaisItens/list/ImportacaoDadosAdicionaisItensList";
import PropostaForm from "@/pages/licitacao/proposta/form/PropostaForm";
import { OrdemCompraList } from "@/pages/licitacao/relatorios/ordemcompra/list/OrdemCompraList";
import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { AnalistaForm } from "../pages/licitacao/cadastro/analista/form/AnalistaForm";
import { AnalistaList } from "../pages/licitacao/cadastro/analista/list/AnalistaList";
import { DadosLojaForm } from "../pages/licitacao/cadastro/dadosLoja/form/DadosLojaForm";
import { DadosLojaList } from "../pages/licitacao/cadastro/dadosLoja/list/DadosLojaList";
import { ProcessoForm } from "../pages/licitacao/cadastro/processo/form/ProcessoForm";
import { ProcessoList } from "../pages/licitacao/cadastro/processo/list/ProcessoList";
import { SignatarioForm } from "../pages/licitacao/cadastro/signatario/form/SignatarioForm";
import { SignatarioList } from "../pages/licitacao/cadastro/signatario/list/SignatarioList";
import { ChecklistList } from "../pages/licitacao/checklist/list/ChecklistList";
import { ContratoList } from "../pages/licitacao/contrato/list/ContratoList";
import { ConcorrentesForm } from "../pages/licitacao/importacao/concorrentes/form/ConcorrentesForm";
import { ConcorrenteList } from "../pages/licitacao/importacao/concorrentes/list/ConcorrentesList";
import { ProdutosConcorrentesForm } from "../pages/licitacao/importacao/produtosConcorrentes/form/ProdutosConcorrentesForm";
import { ProdutosConcorrenteList } from "../pages/licitacao/importacao/produtosConcorrentes/list/ProdutosConcorrentesList";
import { PropostaList } from "../pages/licitacao/proposta/list/PropostaList";
import { PropostaNovoList } from "../pages/licitacao/proposta/list/PropostaNovoList";
import { LicitacaoList } from "../pages/licitacao/relatorios/licitacoes/list/LicitacaoList";
import { LogEmpenhoList } from "../pages/licitacao/relatorios/logempenho/list/LogEmpenhoList";
import PedidoDeVendaList from "@/pages/licitacao/pedidoDeVenda/list/PedidoDeVendaList";
import PedidoDeVendaForm from "@/pages/licitacao/pedidoDeVenda/form/PedidoDeVendaForm";
import { AprovadoresContrato } from "@/pages/licitacao/aprovadores/contrato/AprovadoresContrato";
import { AprovadoresEmpenho } from "@/pages/licitacao/aprovadores/empenho/AprovadoresEmpenho";
import { RequireAuth, roleConstants, RouteGuard } from "@gruposc/auth";

const ProtectedLayout = () => (
  <RequireAuth>
    <Outlet />
  </RequireAuth>
);

const appRouter = createBrowserRouter(
  [
    {
      element: <ProtectedLayout />,
      children: [
        {
          path: "/",
          element: <Navigate to="/checklist" />,
        },
        {
          path: "/checklist",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.cadastro_checklist
                  .ocx_vendas_licitacoes_cadastrochecklist_visualizar
              }
            >
              <ChecklistList />
            </RouteGuard>
          ),
        },
        {
          path: "/checklist/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.cadastro_checklist
                  .ocx_vendas_licitacoes_cadastrochecklist_criar
              }
            >
              <ChecklistList />
            </RouteGuard>
          ),
        },
        {
          path: "/checklist/:id/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.cadastro_checklist
                  .ocx_vendas_licitacoes_cadastrochecklist_excluir
              }
            >
              <ChecklistList />
            </RouteGuard>
          ),
        },
        {
          path: "/aprovadores/contrato",
          element: <AprovadoresContrato />,
        },
        {
          path: "/aprovadores/empenho",
          element: <AprovadoresEmpenho />,
        },
        {
          path: "/aprovar-empenho",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.aprovar_empenho
                  .ocx_vendas_licitacoes_aprovar_empenho_visualizar
              }
            >
              <AprovarEmpenhoList />
            </RouteGuard>
          ),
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
          path: "/importacao-concorrentes",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.importacao
                  .ocx_vendas_licitacoes_concorrentes_visualizar
              }
            >
              <ConcorrenteList />
            </RouteGuard>
          ),
        },
        {
          path: "/empenho/novo",
          element: <NovoEmpenhoDeLicitacao />,
        },
        {
          path: "/empenho/edit",
          element: <EditarEmpenhoDeLicitacao />,
        },
        {
          path: "/importacao-produtos-concorrentes",
          element: <ProdutosConcorrenteList />,
        },
        {
          path: "/importacao-produtos-concorrentes/edit",
          element: <ProdutosConcorrentesForm />,
        },
        {
          path: "/importacao-produtos-concorrentes/novo",
          element: <ProdutosConcorrentesForm />,
        },
        {
          path: "/importacao-concorrentes/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.importacao
                  .ocx_vendas_licitacoes_concorrentes_editar
              }
            >
              <ConcorrentesForm />
            </RouteGuard>
          ),
        },
        {
          path: "/importacao-concorrentes/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.importacao
                  .ocx_vendas_licitacoes_concorrentes_criar
              }
            >
              <ConcorrentesForm />
            </RouteGuard>
          ),
        },
        {
          path: "/analistaresponsavel",
           element: (
            <RouteGuard
              role={
                roleConstants.licitacao.analista
                  .ocx_vendas_licitacoes_analistas_visualizar
              }
            >
              <AnalistaList />
            </RouteGuard>
          ),
        },
        {
          path: "/analistaresponsavel/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.analista
                  .ocx_vendas_licitacoes_analistas_criar
              }
            >
              <AnalistaList />
            </RouteGuard>
          ),
        },

        {
          path: "/analistaresponsavel/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.analista
                  .ocx_vendas_licitacoes_analistas_editar
              }
            >
              <AnalistaList />
            </RouteGuard>
          ),
        },

        {
          path: "/responsavelprocesso",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.processo
                  .ocx_vendas_licitacoes_processo_visualizar
              }
            >
              <ProcessoList />
            </RouteGuard>
          ),
        },

        {
          path: "/responsavelprocesso/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.processo
                  .ocx_vendas_licitacoes_processo_criar
              }
            >
              <ProcessoList />
            </RouteGuard>
          ),
        },

        {
          path: "/responsavelprocesso/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.processo
                  .ocx_vendas_licitacoes_processo_editar
              }
            >
              <ProcessoList />
            </RouteGuard>
          ),
        },

        {
          path: "/signatarioproposta",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.signatario_proposta
                  .ocx_vendas_licitacoes_signatario_proposta_visualizar
              }
            >
              <SignatarioList />
            </RouteGuard>
          ),
        },

        {
          path: "/signatarioproposta/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.signatario_proposta
                  .ocx_vendas_licitacoes_signatario_proposta_criar
              }
            >
              <SignatarioList />
            </RouteGuard>
          ),
        },

        {
          path: "/signatarioproposta/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.signatario_proposta
                  .ocx_vendas_licitacoes_signatario_proposta_editar
              }
            >
              <SignatarioList />
            </RouteGuard>
          ),
        },

        {
          path: "/contrato",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.contratos
                  .ocx_vendas_licitacoes_contratos_visualizar
              }
            >
              <ContratoList />
            </RouteGuard>
          ),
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
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.estabelecimentos_cnpj
                  .ocx_vendas_licitacoes_dadosloja_visualizar
              }
            >
              <DadosLojaList />
            </RouteGuard>
          ),
        },

        {
          path: "/dadosloja/edit",
           element: (
            <RouteGuard
              role={
                roleConstants.licitacao.estabelecimentos_cnpj
                  .ocx_vendas_licitacoes_dadosloja_editar
              }
            >
              <DadosLojaList />
            </RouteGuard>
          ),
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
          path: "/proposta/novo",
          element: <PropostaNovoList />,
        },

        {
          path: "/contrato/novo",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.contratos
                  .ocx_vendas_licitacoes_contratos_criar
              }
            >
              <ContratoList />
            </RouteGuard>
          ),
        },

        {
          path: "/contrato/:id/edit",
          element: (
            <RouteGuard
              role={
                roleConstants.licitacao.contratos
                  .ocx_vendas_licitacoes_contratos_editar
              }
            >
              <ContratoList />
            </RouteGuard>
          ),
        },
        {
          path: "/pedido-venda",
          element: <PedidoDeVendaList />,
        },
        {
          path: "/pedido-venda/new",
          element: <PedidoDeVendaForm />,
        },
        {
          path: "/pedido-venda/:id/edit",
          element: <PedidoDeVendaForm />,
        },
        {
          path: "/pedido-venda",
          element: <PedidoDeVendaList />,
        },
        {
          path: "/pedido-venda/new",
          element: <PedidoDeVendaForm />,
        },
        {
          path: "/pedido-venda/:id/edit",
          element: <PedidoDeVendaForm />,
        },
      ],
    },
  ],
  {
    basename: "/licitacao",
  }
);

export default appRouter;
