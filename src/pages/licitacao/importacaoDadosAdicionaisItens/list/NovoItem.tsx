import { Button, Card, InputControl, InputNumberControl, Modal } from "gruposc-ui";
import { Grid, Stack } from '@mui/system'
import { useState } from 'react'
import AutoSizer from 'react-virtualized-auto-sizer'
import { useForm } from 'react-hook-form'

interface NovoItemProps {
    open: boolean;
    onClose: () => void;
}

const defaultFilters = {
};

export function NovoItem({ open, onClose }: NovoItemProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<any>(defaultFilters);

  const { control, handleSubmit, reset, watch } = useForm<any>({
          defaultValues: defaultFilters,
        });

  function handleClose() {
    onClose?.();
  }

    async function handleGetData(page: number) {

      try {
      /* const response = await NovoItemService.listDataUser({
          contratoLicitacaoId: item.contratoLicitacaoId,
          clienteId: item.clienteId,
          estabelecimentoId: item.estabelecimentoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq,
          empenhoCodigoId: item.empenhoCodigoId,
          tipoPedidoId: item.tipoPedidoId,
          clienteIdFaturamento: item.clienteIdFaturamento,
          itemId: String(item.itemId),
          tipoEnderecoId: String(item.tipoEnderecoId),
        });*/

        //const { data} = response;

        setCurrentPage(page);
        //setDataUser(data);
      } catch (e) {
        console.log("erro handleGetData", e);
      }
    }

    function handleSearch(data) {
        handleGetData(1);
        setFilters(data);
      }

     function handleClear() {
        reset({ ...defaultFilters,
            dataInicio: '',
            dataFim: '',

         });
        setFilters(defaultFilters);
      }


  return (
    <Modal
        maxWidth="xl"
        fullWidth
        title="Novo Item"
        open={open}
        onClose={handleClose}
   >
    <Stack sx={{ height: "75vh" }}>
      <Stack flex={1} gap={'14px'}>
        <Card>
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Item ID:"
                name="itemId"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999}
                min={0}
              />
            </Grid>
          </Grid>
        </Card>
        <Card>
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="RMS:"
                name="rms"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999}
                min={0}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Codigo GGREM:"
                name="codGGREM"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999999999999}
                min={0}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Validade:"
                name="validade"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999}
                min={0}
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
                label="Procedencia:"
                name="procedencia"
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
                label="Fabricante:"
                name="fabricante"
              />
            </Grid>
            <Grid
              size={{
                lg: 12,
                md: 12,
                xs: 12,
              }}
            >
              <Stack
                direction={'row'}
                justifyContent={'end'}
                gap={'5px'}
              >
                <Button
                variant="contained"
                color="primary"
                onClick={() => {}}
                >
                    Gravar
                </Button>
                <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => {}}
                    >
                    Fechar
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Card>
      </Stack>
    </Stack>
  </Modal>

  );
}

