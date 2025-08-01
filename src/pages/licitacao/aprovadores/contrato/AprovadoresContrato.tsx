
import { Stack } from "@mui/material";
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { ListaNaoSelecionados } from './components/ListaNaoSelecionados'
import { ListaSelecionados } from './components/ListaSelecionadoss'
import { useEffect, useState } from "react";
import AprovadoresContratoService from "../services/AprovadoresContratoService";

export function AprovadoresContrato() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovadores Contrato" } });

  const [tipoUsuario, setTipoUsuario] = useState<
    { label: string; value: string }[]
  >([]);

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
      <ListaNaoSelecionados tipoUsuario={tipoUsuario} />
      <ListaSelecionados tipoUsuario={tipoUsuario} />
    </Stack>
  );
}
