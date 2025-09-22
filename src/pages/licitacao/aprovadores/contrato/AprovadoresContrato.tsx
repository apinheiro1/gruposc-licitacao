
import { Stack } from "@mui/material";
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { ListaNaoSelecionados } from './components/ListaNaoSelecionados'
import { ListaSelecionados } from './components/ListaSelecionadoss'
import { useEffect, useState, useCallback } from "react";
import AprovadoresContratoService from "../services/AprovadoresContratoService";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const componentRoles = {
  listanaoselecionados_visualizar:
    roleConstants.licitacao.aprovadores_contrato
      .ocx_vendas_licitacoes_aprovadorescontrato_listanaoselecionados_visualizar,
  listaselecionados_visualizar:
    roleConstants.licitacao.aprovadores_contrato
      .ocx_vendas_licitacoes_aprovadorescontrato_listaselecionados_visualizar,
  adicionar:
    roleConstants.licitacao.aprovadores_contrato
      .ocx_vendas_licitacoes_aprovadorescontrato_listanaoselecionados_adicionar,
  remover:
    roleConstants.licitacao.aprovadores_contrato
      .ocx_vendas_licitacoes_aprovadorescontrato_listaselecionados_remover,
} as const;

export function AprovadoresContrato() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovadores Contrato" } });

  const { permissions } = useRolePermissions(componentRoles);

  const [tipoUsuario, setTipoUsuario] = useState<
    { label: string; value: string }[]
  >([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    getTipoUsuario();
  }, []);

  async function getTipoUsuario() {

    await AprovadoresContratoService.listarTipoUsuario()
      .then((res) => {
        setTipoUsuario(
          res.data.map((item: any) => ({
            label: item.usuarioTipoDescricao,
            value: item.usuarioTipoId,
          }))
        );
      })
      .catch((err) => {
        console.log(err);
      });
  }

    return (
    <Stack direction="row" spacing={2} width="100%">
      <ListaNaoSelecionados tipoUsuario={tipoUsuario} refreshKey={refreshKey} onRefresh={handleRefresh} />
      <ListaSelecionados tipoUsuario={tipoUsuario} refreshKey={refreshKey} onRefresh={handleRefresh} />
    </Stack>
  );
}
