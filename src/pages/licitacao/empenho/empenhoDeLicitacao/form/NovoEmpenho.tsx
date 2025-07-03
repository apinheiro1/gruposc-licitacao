import { Box, Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  AgColDef,
  AsyncAutocomplete,
  SubHeader,
  AgTable,
  AsyncAutocompleteControl,
  Card,
  formatCurrency,
  SelectControl,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Checkbox, Grid2 as Grid, IconButton, Paper, Popover, TextField, Tooltip, Typography } from "@mui/material";
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { PiDownloadSimple } from "react-icons/pi";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useEffect, useMemo, useState } from "react";
import { RouterLink } from '@/components'
import NovoEmpenhosService from '../../services/NovoEmpenhosService'
import { FaClipboard } from 'react-icons/fa'
import { BsHandThumbsUpFill, BsTrashFill } from 'react-icons/bs'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { EmpenhoDocumentoAnexo } from './components/EmpenhoDocumentoAnexo'
import { EmpenhoContratoItem } from './components/EmpenhoContratoItem'
import { toast } from 'react-toastify'
import { EmpenhoHistorico } from './components/EmpenhoHistorico'
import { ProcessoAnexo } from './components/ProcessoAnexo'

const defaultFilters: any = {
  dataInicio: undefined,
};

export function NovoEmpenhoDeLicitacao() {
  useDispatchRouteChangeEvent({ data: { title: "Dados do Empenho" } });

  const pageSize = 50;
  const [anchorElDadosBancarios, setAnchorElDadosBancarios] = useState<null | HTMLElement>(null);
  const openDadosBancarios = Boolean(anchorElDadosBancarios);
  const [anchorElDocumentos, setAnchorElDocumentos] = useState<null | HTMLElement>(null);
  const openDocumentos = Boolean(anchorElDocumentos);
  const [data, setData] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [observationsContract, setObservationsContract] = useState("");
  const [activeObservationsContract, setActiveObservationsContract] = useState(true);
  const [observationsCommitment, setObservationsCommitment] = useState("");
  const [activeFields, setActiveFields] = useState(true);
  const [empenhoDocumentoAnexoIndex, setEmpenhoDocumentoAnexoIndex] = useState(-1);
  const [processoIndex, setProcessoIndex] = useState(-1);
  const [showModalHistorico, setShowModalHistorico] = useState(false);

  const { control, handleSubmit, reset, watch } = useForm<any>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState<any>(defaultFilters);

  useEffect(() => {
    handleGetData(1);
    setData([]);
    setCount(0);
  }, [filters]);

  function onSubmit(data) {

  }

  function handleHistorico() {
    if (activeFields) {
      setShowModalHistorico(true);
      return;
    }

    toast.error("Erro tentando mostrar historico da proposta: Index was outside the bounds of the array.");
  }

  const renderActions = useMemo(() => {
      return (
        <>
          <Button
            component={RouterLink}
            href="/empenho"
            variant="outlined"
            color="primary"
          >
            Cancelar
          </Button>
          <Button variant="contained" color="primary" onClick={() => handleHistorico()}>
            Histórico
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit((data) => onSubmit(data))}
          >
            Salvar
          </Button>
        </>
      );
    }, []);

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await NovoEmpenhosService.new();

      const { data: rows, hasNextPage } = response;

      let newData = [...rows];

      if (page > currentPage) {
        newData = [...data, ...newData];
      }

      let newCount = 0;

      if (hasNextPage) {
        const rowWithFullPages = pageSize * page;
        newCount = rowWithFullPages + 1;
      } else {
        if (page <= 1) {
          newCount = rows.length;
        } else {
          const fullPages = page - 1;
          const rowWithFullPages = fullPages * pageSize;
          newCount = rowWithFullPages + rows.length;
        }
      }

      setCurrentPage(page);
      setData(newData);
      setCount(newCount);
      setLoadingData(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        checkboxSelection: true,
        headerCheckboxSelection: true,
        field: "id",
        headerName: "",
        maxWidth: 50,
        minWidth: 50,
      },
      { field: "TavarItem", headerName: "Tavar Item", minWidth: 110,
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            console.log('checkbox changed')
          };
            return (
              <Box
                height="100%"
                display="flex"
                justifyContent="center"
                alignItems="center"
              >
                <Checkbox onChange={handleChange} />
              </Box>
            );
          },
       },
      { field: "Codigo", headerName: "Código" },
      { field: "Descricao", headerName: "Descrição", minWidth: 300 },
      { field: "Fabricante", headerName: "Fabricante", minWidth: 300 },
      { field: "Qtde", headerName: "Qtde" },
      { field: "QtdeLiberada", headerName: "Qtde Liberada", minWidth: 150 },
      { field: "SaldoEmpenho", headerName: "Saldo Empenho", minWidth: 200 },
      { field: "Valor", headerName: "Valor", minWidth: 200 },
      { field: "ValorTotal", headerName: "Valor Total", minWidth: 200 },
      { field: "SaldoContrato", headerName: "Saldo Contrato", minWidth: 200 },
      { field: "NFDevolucao", headerName: "NF Devolução" },
      { field: "EnderecoEntrega", headerName: "Endereço de Entrega", minWidth: 300 },
      { field: "Status", headerName: "Status" },
      {
        field: "",
        headerName: "",
        cellRenderer: ({ data: row, node: { rowIndex }  }) => {
            return (
              <Stack
                direction="row"
                gap="4px"
                justifyContent="center"
                alignItems="center"
              >
                <IconButton>
                  <HiOutlineMagnifyingGlass onClick={() => {}} />
                </IconButton>
              </Stack>
            );

        },
      },
      {
        field: "",
        headerName: "",
        cellRenderer: ({ data: row, node: { rowIndex }  }) => {
            return (
              <Stack
                direction="row"
                gap="4px"
                justifyContent="center"
                alignItems="center"
              >
                <IconButton>
                  <BsTrashFill size={25} />
                </IconButton>
              </Stack>
            );

        },
      },
    ];

    return columns;
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function handleSearch(data) {
    setFilters(data);
  }

  const handleOpenDadosBancarios = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElDadosBancarios(event.currentTarget);
  };
  const handleCloseDadosBancarios = () => {
    setAnchorElDadosBancarios(null);
  };

  const handleOpenDocumentos = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElDocumentos(event.currentTarget);
  };
  const handleCloseDocumentos = () => {
    setAnchorElDocumentos(null);
  };


  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >

          {/*<AsyncAutocompleteControl
            control={control}
            name="Cliente"
            label="CNPJ"
            //fetchOptions={fetchClientes}
            //getOptionLabel={(opt) => `${opt.clienteCNPJ}`}
            //getOptionKey={(opt) => opt.ufId}
            //renderOption={renderClientOption}
            helperText="Contrato/Licitação / CNPJ / Razão Social / CD"
            paginated={false}
          />*/}
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="-"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Contrato/Licitação"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Modalidade"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <InputControl
              control={control}
              label="Processo"
              name="MUDAR"
              disabled={true}
              fullWidth
            />
            <IconButton size="small" onClick={() => setEmpenhoDocumentoAnexoIndex(0)}>
              <AttachFileIcon />
            </IconButton>
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 43,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Representante"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <InputControl control={control} label="Dados bancários" name="dadosBancarios" disabled fullWidth />
            <IconButton size="small" onClick={handleOpenDadosBancarios}>
              <AiOutlineInfoCircle />
            </IconButton>
          </Stack>
          <Popover
            open={openDadosBancarios}
            anchorEl={anchorElDadosBancarios}
            onClose={handleCloseDadosBancarios}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          >
            <Typography sx={{ p: 2, maxWidth: 220 }}>
              {/* Informações dos dados bancários */}
            </Typography>
          </Popover>
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 32,
            xs: 12,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <InputControl control={control} label="Documentos" name="documentos" disabled fullWidth />
            <IconButton size="small" onClick={handleOpenDocumentos}>
              <AiOutlineInfoCircle />
            </IconButton>
          </Stack>
          <Popover
            open={openDocumentos}
            anchorEl={anchorElDocumentos}
            onClose={handleCloseDocumentos}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          >
            <Typography sx={{ p: 2, maxWidth: 220 }}>
              {/* Informações dos documentos */}
            </Typography>
          </Popover>
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="CD"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data do contrato"
            name="MUDAR"
            disabled={true}
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Validade"
            name="MUDAR"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Vigência"
            name="MUDAR"
            disabled={true}
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Status"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <InputControl
              control={control}
              label="Empenho/Documento"
              name="MUDAR"
              disabled={true}
              fullWidth
            />
            <IconButton size="small" onClick={() => setProcessoIndex(0)}>
              <AttachFileIcon />
            </IconButton>
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <SelectControl
              control={control}
              label="CNPJ de faturamento"
              name="MUDAR"
              options={[]}
              disabled={true}
            />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <SelectControl
              control={control}
              label="Natureza do empenho"
              name="MUDAR"
              options={[]}
              disabled={true}
            />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data do recebimento do Empenho"
            name="MUDAR"
            disabled={true}
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Prazo de entrega"
            name="MUDAR"
            disabled={true}
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data limite de entrega"
            name="MUDAR"
            disabled={true}
            type="date"
          />
        </Grid>
      </Grid>
    );
  }

  function handleCloseEmpenhoDocumentoAnexo () {
    setEmpenhoDocumentoAnexoIndex(-1);
  }

  function handleCloseProcessoAnexo () {
    setProcessoIndex(-1);
  }

  return (
    <Stack
      direction="column"
      flexGrow={1}
      flexBasis={0}
      gap={"14px"}
      height="100%"
    >
      <Stack>
        <SubHeader
          actions={renderActions}
          goToBackLabel="Voltar"
          goToBackHref="/empenho"
          routerLink={RouterLink}
        />
      </Stack>
      <Box sx={{ minHeight: 400 }}>
        <CardFilter
          title="Filtros"
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderSingleFilter()}
        />
        </Box>

      <Stack direction="row" spacing={2}>
        <TextField
          label="Observações do contrato"
          value={observationsContract}
          onChange={(e) => setObservationsContract(e.target.value)}
          multiline
          rows={3}
          fullWidth
          disabled={activeObservationsContract}
        />
        <TextField
          label="Observações do empenho"
          value={observationsCommitment}
          onChange={(e) => setObservationsCommitment(e.target.value)}
          multiline
          rows={3}
          fullWidth
        />
      </Stack>


      <Box>
        <Card>
          <Stack>
            <Typography
              sx={{ fontSize: 18 }}
              color="var(--mui-palette-primary-main)"
            >
              Itens do empenho
            </Typography>
          </Stack>
          <Stack>
            <Stack>
              <Grid container justifyContent={'center'} alignItems={'center'} columnSpacing={2} flexGrow={1} wrap="wrap">
                <Grid
                  size={{
                    lg: 5,
                    md: 5,
                    xs: 12,
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems={"center"}
                    gap={2}
                  >
                    Selecionar itens do Empenho:
                    <IconButton>
                      <HiOutlineMagnifyingGlass onClick={() => {}} />
                    </IconButton>
                  </Stack>
                </Grid>
                <Grid
                  size={{
                    lg: 7,
                    md: 7,
                    xs: 12,
                  }}
                >
                  <Stack
                    flexBasis={0}
                    flexGrow={1}
                    direction="row"
                    sx={{ height: "100%", paddingTop: "2px" }}
                    gap={2}
                  >
                    <Stack
                      sx={{ height: "100%" }}
                      justifyContent="center"
                    >
                      <InputControl
                        control={control}
                        label="Total de itens"
                        name="MUDAR"
                      />
                    </Stack>
                    <Stack justifyContent="center">
                      <Stack
                        sx={{
                          height: "34px",
                          background: "var(--mui-palette-primary-main)",
                          borderRadius: "8px",
                          padding: "0 4px 0 10px",
                        }}
                        alignItems="center"
                        direction="row"
                      >
                        <Stack
                          sx={{
                            color: "#fff",
                            padding: "0 10px 0 0",
                            textWrap: "nowrap",
                          }}
                          flexWrap="nowrap"
                        >
                          Empenho valor total:
                        </Stack>
                        <Stack
                          sx={{
                            background: "#fff",
                            color: "var(--mui-palette-primary-main)",
                            padding: "0px 10px",
                            borderRadius: "0px 6px 6px 0px",
                            height: "26px",
                            textWrap: "nowrap",
                          }}
                        >
                          {formatCurrency(230.00)}
                        </Stack>
                      </Stack>
                    </Stack>
                    <Stack  justifyContent="center">
                      <Tooltip title="Gerar ordem de compra" arrow>
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<FaClipboard style={{ fontSize: 18 }} />}
                        sx={{ gap: "8px", lineHeight: 1, alignItems: "center" }}
                      >
                        Gerar OC
                      </Button>
                      </Tooltip>
                    </Stack>
                    <Stack justifyContent="center" sx={{ display: activeFields ? 'flex' : 'none' }}>
                      <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<PiDownloadSimple />}
                      >
                        Exportar
                      </Button>
                    </Stack>
                    <Stack justifyContent="center" alignItems="center" sx={{ display: activeFields ? 'flex' : 'none' }}>
                      <Tooltip title="Visualizar registros de ordem de compra" arrow>
                        <Button
                          variant="contained"
                        >
                          OC
                        </Button>
                      </Tooltip>
                    </Stack>
                    <Stack justifyContent="center" alignItems="center" sx={{ display: activeFields ? 'flex' : 'none' }}>
                      <Tooltip title="Aprovar tudo" arrow>
                        <Button
                          variant="contained"
                          sx={{ minWidth: 48, padding: 1 }}
                        >
                          <BsHandThumbsUpFill size={20} />
                        </Button>
                      </Tooltip>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>
            </Stack>
            <Stack sx={{ marginTop: 2 }}>
            <AgTable
                columnDefs={getTableColumns()}
                rowData={data}
                totalCount={count}
                paginationType="infinite"
                onGetData={handleGetData}
                pageSize={pageSize}
                loading={loadingData}
                page={currentPage}
                autoFireFirstTime={false}
                rowSelection="multiple"
                onSelectionChanged={(params) => {
                  const selectedRows = params.api.getSelectedRows();
                  console.log("Selecionados:", selectedRows);
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Box>

      <EmpenhoHistorico
        open={showModalHistorico}
        onClose={() => setShowModalHistorico(false)}
      />

      <ProcessoAnexo
        item={processoIndex >= 0 ? data[processoIndex] : null}
        onClose={handleCloseProcessoAnexo}
      />

      <EmpenhoDocumentoAnexo
        item={empenhoDocumentoAnexoIndex >= 0 ? data[empenhoDocumentoAnexoIndex] : null}
        onClose={handleCloseEmpenhoDocumentoAnexo}
      />

      <EmpenhoContratoItem
         item={empenhoDocumentoAnexoIndex >= 0 ? data[empenhoDocumentoAnexoIndex] : null}
         onClose={handleCloseEmpenhoDocumentoAnexo}
       />

    </Stack>
  );
}
