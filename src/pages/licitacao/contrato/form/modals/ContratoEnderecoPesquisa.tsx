import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid, IconButton, Tooltip } from "@mui/material";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  InputControl,
  Modal,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { FaCheck } from "react-icons/fa";
import { EnderecoFaturamentoFormApi } from "../../types/ContratoTypes";
import {
  ContratoEnderecoFormData,
  ContratoEnderecoSchema,
} from "../ContratoForm.Schema";

const ROW_HEIGHT = 42;
const HEADER_HEIGHT = 70;
const MAX_GRID_HEIGHT = 250;

function calcTotalGridHeight(
  qtdItens: number,
  maxHeight: number = MAX_GRID_HEIGHT
) {
  return Math.min(maxHeight, HEADER_HEIGHT + qtdItens * ROW_HEIGHT);
}

interface ContratoEnderecoPesquisaProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: any) => void;
  enderecos: Partial<EnderecoFaturamentoFormApi>[];
}

export function ContratoEnderecoPesquisa({
  open,
  onClose,
  enderecos,
  onSelectItem,
}: ContratoEnderecoPesquisaProps) {
  const { control, watch, handleSubmit, setValue, reset } =
    useForm<ContratoEnderecoFormData>({
      resolver: zodResolver(ContratoEnderecoSchema),
    });

  function handleClose() {
    onClose?.();
  }

  const columns: AgColDef<Partial<EnderecoFaturamentoFormApi>>[] = [
    { field: "tipo", headerName: "Tipo de endereço" },
    { field: "cep", headerName: "CEP" },
    { field: "endereco", headerName: "Endereço" },
    { field: "bairro", headerName: "Bairro" },
    { field: "cidade", headerName: "Cidade" },
    { field: "uf", headerName: "UF" },
    { field: "pais", headerName: "País" },
    { field: "representante", headerName: "Representante" },
    {
      field: "cep",
      headerName: "Selecionar",
      maxWidth: 80,
      minWidth: 80,
      cellRenderer: () => (
        <Stack direction="row">
          <Tooltip title="Selecionar Item">
            <IconButton color="success" onClick={() => {}}>
              <FaCheck size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  const height = calcTotalGridHeight(enderecos.length);

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Contrato X Endereços"
      open={open}
      onClose={handleClose}
      actions={[
        <Button variant="outlined" onClick={handleClose}>
          Fechar
        </Button>,
      ]}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Stack direction="column" gap="16px">
          <Stack>
            <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
              <Grid
                size={{
                  lg: 4,
                  md: 4,
                  xs: 12,
                }}
              >
                <InputControl
                  control={control}
                  label="Tipo de endereço"
                  name="tipo"
                />
                <InputControl control={control} label="CEP" name="cep" />
                <InputControl
                  control={control}
                  label="Endereço"
                  name="endereco"
                  helperText="Ex: Avenida Ibirapuera, 2120"
                />
              </Grid>
              <Grid
                size={{
                  lg: 4,
                  md: 4,
                  xs: 12,
                }}
              >
                <InputControl
                  control={control}
                  label="Representante"
                  name="representante"
                />
                <InputControl control={control} label="Pais" name="pais" />
                <InputControl control={control} label="UF" name="uf" />
              </Grid>
              <Grid
                size={{
                  lg: 4,
                  md: 4,
                  xs: 12,
                }}
              >
                <InputControl
                  control={control}
                  label="Cidade"
                  name="cidade"
                  helperText="Ex: Avenida Ibirapuera, 2120"
                />
                <InputControl control={control} label="Bairro" name="bairro" />
                <InputControl
                  control={control}
                  label="Observação de endereço"
                  name="obs"
                  multiline
                  minRows={2}
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack direction="row" gap="16px" justifyContent="center">
            <Button variant="outlined" color="primary">
              Incluir
            </Button>
            <Button variant="outlined" color="primary">
              Limpar
            </Button>
            <Button variant="outlined" color="primary">
              Adicionar
            </Button>
          </Stack>
        </Stack>
        <Stack flex={1} minHeight={height}>
              <AgTable<Partial<EnderecoFaturamentoFormApi>>
                columnDefs={columns}
                rowData={enderecos}
                totalCount={1}
                paginationType="infinite"
                height={height}
                minHeight={height}
              />
        </Stack>
      </Stack>
    </Modal>
  );
}
