
import { Stack } from "@mui/material";
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { ListaNaoSelecionados } from './components/ListaNaoSelecionados'
import { ListaSelecionados } from './components/ListaSelecionadoss'

export function AprovadoresEmpenho() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovadores Empenho" } });

  return (
    <Stack direction="row" spacing={2} width="100%">
      <ListaNaoSelecionados />
      <ListaSelecionados />
    </Stack>
  );
}
