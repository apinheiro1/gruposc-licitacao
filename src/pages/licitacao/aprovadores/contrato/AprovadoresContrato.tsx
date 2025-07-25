
import { Stack } from "@mui/material";
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { ListaNaoSelecionados } from './components/ListaNaoSelecionados'
import { ListaSelecionados } from './components/ListaSelecionadoss'

export function AprovadoresContrato() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovadores Contrato" } });

  return (
    <Stack direction="row" spacing={2} width="100%">
      <ListaNaoSelecionados />
      <ListaSelecionados />
    </Stack>
  );
}
