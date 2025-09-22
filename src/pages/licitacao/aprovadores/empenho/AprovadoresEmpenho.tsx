import { Stack } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { ListaNaoSelecionados } from "./components/ListaNaoSelecionados";
import { ListaSelecionados } from "./components/ListaSelecionadoss";
import { useEffect, useState, useCallback } from "react";
import AprovadoresEmpenhoService from "../services/AprovadoresEmpenhoService";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const componentRoles = {
  visualizar:
    roleConstants.licitacao.aprovadores_empenho
      .ocx_vendas_empenhos_aprovar_visualizar,
  exportar:
    roleConstants.licitacao.aprovadores_empenho
      .ocx_vendas_empenhos_aprovar_exportar,
  aprovar:
    roleConstants.licitacao.aprovadores_empenho
      .ocx_vendas_empenhos_aprovar_aprovar,
  reprovar:
    roleConstants.licitacao.aprovadores_empenho
      .ocx_vendas_empenhos_aprovar_reprovar,
  log:
    roleConstants.licitacao.aprovadores_empenho
      .ocx_vendas_empenhos_aprovar_log,
} as const;

export function AprovadoresEmpenho() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovadores Empenho" } });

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
    await AprovadoresEmpenhoService.listarTipoUsuario()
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
      <ListaNaoSelecionados
        tipoUsuario={tipoUsuario}
        refreshKey={refreshKey}
        onRefresh={handleRefresh}
      />
      <ListaSelecionados
        tipoUsuario={tipoUsuario}
        refreshKey={refreshKey}
        onRefresh={handleRefresh}
      />
    </Stack>
  );
}
