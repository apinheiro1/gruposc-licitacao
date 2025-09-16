import { useEffect, useState } from "react";
import {
  Card,
  Stack,
  Typography,
  Box,
  CircularProgress,
  Grid2 as Grid,
} from "@mui/material";
import {
  AgTable,
  AutocompleteControl,
  Button,
  InputControl,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import Divider from "@mui/material/Divider";
import { useForm } from "react-hook-form";
import AutoSizer from "react-virtualized-auto-sizer";
import { ModalPesquisarClienteTableColumns } from "./ModalPesquisarClienteTableColumns";
interface Cliente {
  cnpj: string;
  razaoSocial: string;
  codigoERP: string;
  codigoID: string;
  condicaoPagamento: string;
  limiteCredito?: string;
  creditoDisponivel?: string;
  status: string;
}

interface ModalPesquisarClienteProps {
  open: boolean;
  onClose: () => void;
  onSelectClient: (client: any) => void;
}

export default function ModalPesquisarCliente({
  open,
  onClose,
}: ModalPesquisarClienteProps) {
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([{}]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const pageSize = 50;

  const [cds, setCds] = useState<SelectOptionType[]>([
    { label: "CD 1", value: 1 },
    { label: "CD 2", value: 2 },
    { label: "CD 3", value: 3 },
  ]);

  const { control, watch, handleSubmit, setValue, reset } = useForm<any>({
    // useForm<PedidoDeVendaFormData>({
    // resolver: zodResolver(PedidoDeVendaFormSchema),
  });

  async function handleGetData(page: number) {
    // const apiFilters = getApiFilters(filters);
    // setLoadingData(true);
    // try {
    //   const response = await RelatorioService.listRelLicitacoes({
    //     ...apiFilters,
    //   });
    //   const { data: rows, hasNextPage } = response;
    //   const { newData, newCount } = calcularPaginacao(
    //     rows,
    //     hasNextPage,
    //     page,
    //     currentPage,
    //     pageSize,
    //     data
    //   );
    //   setCurrentPage(page);
    //   setData(newData);
    //   setCount(newCount);
    // } catch (e) {
    //   console.log("erro handleGetData", e);
    // } finally {
    //   setLoadingData(false);
    // }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      fullHeight
      title={"Pesquisar cliente"}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={onClose}>
              Fechar
            </Button>
          </Box>
        </Stack>
      }
    >
      <Stack height="100%" width="100%" gap={1}>
        <Stack>
          <Grid container spacing="14px">
            <Grid
              size={{
                lg: 5,
                md: 5,
                xs: 5,
              }}
            >
              <InputControl
                control={control}
                label="Pesquisar"
                name="codClient"
                helperText="Contrato, Empenho, CNPJ ou Razão Social"
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 4,
              }}
            >
              <AutocompleteControl
                control={control}
                label="CD"
                name="cd"
                options={cds}
              />
            </Grid>
            <Grid
              size={{
                lg: 3,
                md: 3,
                xs: 3,
              }}
            >
              <Stack direction="row" gap={1} height="74px" alignItems="center">
                <Button variant="outlined">Limpar</Button>
                <Button variant="contained">Pesquisar</Button>
              </Stack>
            </Grid>
          </Grid>
        </Stack>

        <Stack flexGrow={1} flexBasis={0}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<any>
                columnDefs={ModalPesquisarClienteTableColumns.columns}
                rowData={data}
                totalCount={count}
                paginationType="infinite"
                onGetData={handleGetData}
                pageSize={pageSize}
                loading={loadingData}
                page={currentPage}
                autoFireFirstTime={false}
                height={height}
                minHeight={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>
    </Modal>
  );
}
