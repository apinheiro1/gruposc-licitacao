import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  Modal,
} from "gruposc-ui";
import AutoSizer from "react-virtualized-auto-sizer";
import { ContratoHistoricoApiList } from "../../types/ContratoTypes";

interface ContratoHistoricoProps {
  open: boolean;
  onClose: () => void;
  historico: ContratoHistoricoApiList[];
}

export function ContratoHistorico({ open, onClose, historico }: ContratoHistoricoProps) {
  function handleClose() {
    onClose?.();
  }

  const columns: AgColDef<ContratoHistoricoApiList>[] = [
    { field: "dataHora", headerName: "Data / Hora" },
    { field: "usuario", headerName: "Usuário" },
    { field: "contratoStatus", headerName: "Status" },
    { field: "registros", headerName: "Registros" },
  ];

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Historico"
      open={open}
      onClose={handleClose}
      actions={[
        <Button
          variant="outlined"
          onClick={handleClose}
        >
          Fechar
        </Button>
      ]}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<ContratoHistoricoApiList>
              columnDefs={columns}
              rowData={historico}
              paginationType="infinite"
              height={height}
              minHeight={height}
              width={width}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
