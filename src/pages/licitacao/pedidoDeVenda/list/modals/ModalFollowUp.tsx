import { useEffect, useRef, useState } from "react";
import AutoSizer from 'react-virtualized-auto-sizer';
import {
  Stack,
  Grid2 as Grid,
  Typography,
} from "@mui/material";
import {
  Button,
  AgTable,
  Modal,
  AgColDef,
  InputControl,
  AsyncAutocompleteControl,
  AsyncAutocompleteOdataRef,
} from "gruposc-ui";
import productTableService from "../../services/ProductTableService";
import { FollowUpForm, followUpInitialValue, FollowUpModel } from "../../types/FollowUp";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FollowUpTipoModel } from "../../types/FollowUpParams";
import dayjs from "dayjs";

export default function ModalFollowUp({ pedido, onClose }: { pedido: [number, string]; onClose: () => void }) {
  const columns: AgColDef<FollowUpModel, any>[] = [
    {
      headerName: "Data",
      field: "followUpDataContato",
      cellRenderer: ({ data }) => !data.followUpDataContato ? "" : dayjs(data.followUpDataContato).format('DD/MM/YYYY HH:mm:ss'),
    },
    { headerName: "Responsável", field: "followUpResponsavelNome" },
    { headerName: "Ocorrência", field: "clienteNome" },
    { headerName: "Lembrete", field: "clienteNome" },
    { headerName: "Tipo", field: "followUpTipoDescricao" },
  ];

  const { control, handleSubmit, reset } = useForm<FollowUpForm>({
    defaultValues: followUpInitialValue as any,
  });

  const tipoRef = useRef<AsyncAutocompleteOdataRef>(null);

  const [data, setData] = useState<any[]>([{}]);
  const [loading, setLoading] = useState(false);

  async function handleGetData() {
    if (pedido[0] <= 0) return;
    setLoading(true);
    try {
      const data = await productTableService.listFollowUp(pedido[0]);

      setData(data);

    } finally {
      setLoading(false);
    }
  }

  async function saveFollowUp(data: FollowUpForm) {
    try {
      let parsedData = { ...data } as any;
      if (parsedData.followUpTipo) {
        parsedData.followUpTipo = parsedData.followUpTipo.followUpTipo;
      }
      console.log(!parsedData.followUpResponsavel)
      console.log(!parsedData.followUpDataLembrete)
      console.log(!parsedData.followUpTipo)
      console.log(!parsedData.followUpOcorrencia)

      console.log(!parsedData.followUpResponsavel ||
        !parsedData.followUpDataLembrete ||
        !parsedData.followUpTipo ||
        !parsedData.followUpOcorrencia)
      if (!parsedData.followUpResponsavel ||
        !parsedData.followUpDataLembrete ||
        !parsedData.followUpTipo ||
        !parsedData.followUpOcorrencia) {
        toast.error("Preencha todos os campos");
        return;
      }
      await productTableService.saveFollowUp(pedido[0], parsedData);
      // reset();
      handleGetData();
    } catch (error) {
      toast.error("Erro ao salvar follow up");
    }
  }

  useEffect(() => {
    handleGetData();
    reset(followUpInitialValue as any);
  }, [pedido]);

  const defaultFieldSize = {
    lg: 4,
    md: 4,
    xs: 4,
  }
  return (
    <Modal
      open={pedido[0] > 0}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      fullHeight
      title={"Pedido X Follow Up | " + pedido[0]}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Button variant="contained" onClick={handleSubmit(saveFollowUp)}>
            Salvar
          </Button>
          <Button variant="outlined" onClick={onClose}>
            Cancelar
          </Button>
        </Stack>
      }
    >
      <Stack height="100%" width="100%" gap={1}>
        <Stack flexGrow={1} flexBasis={0}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<any>
                columnDefs={columns}
                rowData={data}
                onGetData={handleGetData}
                totalCount={10}
                paginationType="infinite"
                pageSize={10}
                loading={loading}
                autoFireFirstTime={false}
                height={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
        <Stack>
          <Grid container columnSpacing="14px">
            <Grid size={defaultFieldSize}>
              <Typography fontWeight={"500"} fontSize={"0.875rem"}>
                Responsável:
                <Typography>
                  {pedido[1]}
                </Typography>
              </Typography>
            </Grid>
            <Grid size={defaultFieldSize}>
              <InputControl
                control={control}
                label="Lembrete:"
                name="followUpDataLembrete"
                type="date"
              />
            </Grid>
            <Grid size={defaultFieldSize}>
              <AsyncAutocompleteControl
                control={control}
                label="Status:"
                name="followUpTipo"
                fetchOptions={productTableService.listFollowUpTipos}
                getOptionLabel={(opt: FollowUpTipoModel) => opt.descricao}
                getOptionKey={(opt: FollowUpTipoModel) => opt.followUpTipo}
                paginated
                ref={tipoRef}
              />
            </Grid>
            <Grid size={{ lg: 12, md: 12, xs: 12, }}>
              <InputControl
                control={control}
                label="Ocorrência:"
                name="followUpOcorrencia"
              />
            </Grid>
          </Grid>
        </Stack>
      </Stack>
    </Modal>
  );
}
