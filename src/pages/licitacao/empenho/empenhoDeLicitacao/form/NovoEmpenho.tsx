import { RouterLink } from '@/components';
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import {
  Checkbox,
  Grid2 as Grid,
  IconButton,
  Popover,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useQuery } from '@tanstack/react-query';
import {
  AgColDef,
  AgTable,
  Button,
  Card,
  CardFilter,
  formatCurrency,
  InputControl,
  SelectControl,
  SelectOptionType,
  SubHeader,
} from 'gruposc-ui';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import { BsTrashFill } from 'react-icons/bs';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { PiDownloadSimple } from 'react-icons/pi';
import NaturezaEmpenhoService from '../../services/NaturezaEmpenhoService';
import NovoEmpenhosService from '../../services/NovoEmpenhosService';
import { ItemEmpenho } from '../../types/EmpenhoTypes';
import { EmpenhoCNPJ } from './components/EmpenhoCNPJ';
import { EmpenhoContratoItem } from './components/EmpenhoContratoItem';
import { EmpenhoDocumentoAnexo } from './components/EmpenhoDocumentoAnexo';
import { EmpenhoHistorico } from './components/EmpenhoHistorico';
import { ProcessoAnexo } from './components/ProcessoAnexo';
import { toast } from 'react-toastify';
import EmpenhosService from '../../services/EmpenhosService';

const defaultFilters: any = {
  dataInicio: undefined,
  contratoLicitacaoId: '',
  estabelecimentoId: '',
  propostaIdOrigem: '',
  modalidadeLicitacaoDescricao: '',
  contratoLicitacaoData: '',
  clienteIdERP: '',
  contratoLicitacaoProcesso: '',
  contratoLicitacaoValidade: '',
  naturezaempenho: '',
  representanteNome: '',
  contratoLicitacaoVigencia: '',
  contratoLicitacaoDataEmissao: '',
  contratoLicitacaoBancario: '',
  contratoLicitacaoPrazo: '',
  contratoLicitacaoDoctEfetivo: '',
  contratoLicitacaoDataLimite: '',
};

export function NovoEmpenhoDeLicitacao() {
  useDispatchRouteChangeEvent({ data: { title: 'Dados do Empenho' } });

  const pageSize = 50;
  const [anchorElDadosBancarios, setAnchorElDadosBancarios] =
    useState<null | HTMLElement>(null);
  const openDadosBancarios = Boolean(anchorElDadosBancarios);
  const [anchorElDocumentos, setAnchorElDocumentos] =
    useState<null | HTMLElement>(null);
  const openDocumentos = Boolean(anchorElDocumentos);
  const [data, setData] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [observationsContract, setObservationsContract] = useState('');
  const [observationsCommitment, setObservationsCommitment] = useState('');
  const [activeFields, setActiveFields] = useState(true);
  const [showModalEmpenhoDocumentoAnexo, setShowModalEmpenhoDocumentoAnexo] =
    useState(-1);
  const [empenhoDocumentoAnexos, setEmpenhoDocumentoAnexos] = useState<any[]>([]);
  const [showModalProcessoAnexo, setShowModalProcessoAnexo] = useState(-1);
  const [showModalEmpenhoContratoItem, setShowModalEmpenhoContratoItem] =
    useState(-1);
  const [showModalHistorico, setShowModalHistorico] = useState(false);
  const [showModalCNPJ, setShowModalCNPJ] = useState(false);
  const [itemCnpjCliente, setItemCnpjCliente] = useState<any>(null);
  const [shouldFetchCnpjFaturamento, setShouldFetchCnpjFaturamento] = useState(false);

  const { control, handleSubmit, reset, setValue, getValues } = useForm<any>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState<any>(defaultFilters);

  useEffect(() => {
    handleGetData(1);
    setData([]);
    setCount(0);
  }, [filters]);

  const { data: naturezaempenho } = useQuery<SelectOptionType[]>({
    queryKey: ['naturezaempenho'],
    queryFn: () =>
      NaturezaEmpenhoService.list().then((res) =>
        res.data.map((item) => ({
          label: `${item.naturezaId} - ${item.descricao}`,
          value: item.naturezaId,
        }))
      ),
  });

  const { data: cnpjFaturemento } = useQuery<SelectOptionType[]>({
    queryKey: ['cnpjFaturemento', itemCnpjCliente?.contratoLicitacaoId],
    queryFn: () => {
      return EmpenhosService.cnpjFaturamento({
        clienteId: itemCnpjCliente.clienteId,
        pageSize: 50,
        pageNumber: 0,
      }).then((res) =>
        res.data.map((item) => ({
          label: `${item.descricao}`,
          value: item.clienteIdFaturamento,
        }))
      );
    },
    enabled: shouldFetchCnpjFaturamento && !!itemCnpjCliente
  });

  const dataEmissao = useWatch({ control, name: 'contratoLicitacaoDataEmissao' });

  const prazoDias = useWatch({ control, name: 'contratoLicitacaoPrazo' });

  useEffect(() => {
    if (dataEmissao && prazoDias) {
      const data = new Date(dataEmissao);
      data.setDate(data.getDate() + parseInt(prazoDias));
      const dataLimite = data.toISOString().split('T')[0];
      setValue('contratoLicitacaoDataLimite', dataLimite);
    }
  }, [dataEmissao, prazoDias, setValue]);

  function onSubmit(data) { }

  const renderActions = useMemo(() => {
    return (
      <>
        <Button
          component={RouterLink}
          href='/empenho'
          variant='outlined'
          color='primary'
        >
          Cancelar
        </Button>
        <Button
          variant='contained'
          color='primary'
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
      console.log('erro handleGetData', e);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<ItemEmpenho>[] = [
      {
        field: 'TavarItem',
        headerName: 'Tavar Item',
        minWidth: 110,
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            console.log('checkbox changed');
          };
          return (
            <Box
              height='100%'
              display='flex'
              justifyContent='center'
              alignItems='center'
            >
              <Checkbox onChange={handleChange} />
            </Box>
          );
        },
      },
      { field: 'Codigo', headerName: 'Código' },
      { field: 'Descricao', headerName: 'Descrição', minWidth: 300 },
      { field: 'Fabricante', headerName: 'Fabricante', minWidth: 300 },
      { field: 'Qtde', headerName: 'Qtde' },
      { field: 'QtdeLiberada', headerName: 'Qtde Liberada', minWidth: 150 },
      { field: 'SaldoEmpenho', headerName: 'Saldo Empenho', minWidth: 200 },
      { field: 'Valor', headerName: 'Valor', minWidth: 200 },
      { field: 'ValorTotal', headerName: 'Valor Total', minWidth: 200 },
      { field: 'SaldoContrato', headerName: 'Saldo Contrato', minWidth: 200 },
      { field: 'NFDevolucao', headerName: 'NF Devolução' },
      {
        field: 'EnderecoEntrega',
        headerName: 'Endereço de Entrega',
        minWidth: 300,
      },
      { field: 'Status', headerName: 'Status' },
      {
        field: 'acoes',
        headerName: '',
        cellRenderer: () => {
          return (
            <Stack
              direction='row'
              gap='4px'
              justifyContent='center'
              alignItems='center'
            >
              <IconButton>
                <HiOutlineMagnifyingGlass onClick={() => { }} />
              </IconButton>
            </Stack>
          );
        },
      },
      {
        field: 'acoes',
        headerName: '',
        cellRenderer: () => {
          return (
            <Stack
              direction='row'
              gap='4px'
              justifyContent='center'
              alignItems='center'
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

  const handleOpenEmpenhoDocumentoAnexoModal = () => {
    const clienteIdERP = getValues('clienteIdERP');
    const naturezaEmpenho = getValues('naturezaempenho');
    const contratoLicitacaoId = getValues('contratoLicitacaoId');
    const propostaIdOrigem = getValues('propostaIdOrigem');

    if (clienteIdERP && naturezaEmpenho && contratoLicitacaoId && propostaIdOrigem) {
      setShowModalEmpenhoDocumentoAnexo(0)
    } else {
      toast.error('Selecione um CNPJ de faturamento, natureza de empenho e contrato de licitação.');
    }
  }

  const handleAdicionarAnexo = (novoAnexo: any) => {
    setEmpenhoDocumentoAnexos(prev => [...prev, novoAnexo]);
  };

  const handleRemoverAnexo = (id: number) => {
    setEmpenhoDocumentoAnexos(prev => prev.filter(anexo => anexo.id !== id));
  };

  const handleDataLimite = (dataEmissao: string) => {
    const prazoDias = getValues('contratoLicitacaoPrazo');

    if (dataEmissao && prazoDias) {
      const data = new Date(dataEmissao);
      data.setDate(data.getDate() + parseInt(prazoDias));
      const dataLimite = data.toISOString().split('T')[0];
      setValue('contratoLicitacaoDataLimite', dataLimite);
    }
  }

  function renderClientOption(props, option) {
    return (
      <li {...props} key={`${option.clienteId}-${option.ufId}`}>
        <Stack direction='column' flexGrow={1}>
          <Typography
            sx={{ fontSize: 12, fontWeight: 600 }}
            color='var(--mui-palette-primary-main)'
          >
            {option.clienteRazaoSocial}
          </Typography>
          <Grid container columnSpacing={2} flexGrow={1} wrap='wrap'>
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Typography
                sx={{ fontSize: 11 }}
                color='var(--mui-palette-neutral-800)'
              >
                <strong>ERP ID:</strong> {option.clienteIdERP}
              </Typography>
            </Grid>
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Typography
                sx={{ fontSize: 11 }}
                color='var(--mui-palette-neutral-800)'
              >
                <strong>CNPJ:</strong> {option.clienteCNPJ}
              </Typography>
            </Grid>
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Typography
                sx={{ fontSize: 11 }}
                color='var(--mui-palette-neutral-800)'
              >
                <strong>TIPO DE CRÉDITO:</strong>{' '}
                {option.clienteTipoCredito ?? ''}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </li>
    );
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <Stack direction='column' spacing={1}>
            <Typography variant='body2' fontWeight='bold'>
              CNPJ:
            </Typography>
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 6,
            md: 6,
            xs: 12,
          }}
        >
          <Stack direction='column' spacing={1}>
            <IconButton onClick={() => setShowModalCNPJ(true)}>
              <HiOutlineMagnifyingGlass />
            </IconButton>
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <Stack direction='column' spacing={1}>
            <Typography variant='body2' fontWeight='bold'>
              Status:
            </Typography>
          </Stack>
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
            label='Contrato/Licitação'
            name='contratoLicitacaoId'
            disabled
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
            label='CD'
            name='estabelecimentoId'
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <Stack direction='row' alignItems='center' spacing={1}>
            <InputControl
              control={control}
              label='Empenho/Documento'
              name='propostaIdOrigem'
              fullWidth
            />
            <IconButton
              size='small'
              onClick={handleOpenEmpenhoDocumentoAnexoModal}
            >
              <AttachFileIcon />
            </IconButton>
          </Stack>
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
            label='Modalidade'
            name='modalidadeLicitacaoDescricao'
            disabled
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
            label='Data do contrato'
            name='contratoLicitacaoData'
            disabled
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <SelectControl
            control={control}
            label='CNPJ de faturamento'
            name='clienteIdERP'
            options={cnpjFaturemento || []}
            onFocus={() => {
              if (itemCnpjCliente && !shouldFetchCnpjFaturamento) {
                setShouldFetchCnpjFaturamento(true);
              }
            }}
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <Stack direction='row' alignItems='center' spacing={1}>
            <InputControl
              control={control}
              label='Processo'
              name='contratoLicitacaoProcesso'
              disabled
              fullWidth
            />
            <IconButton
              size='small'
              onClick={() => setShowModalProcessoAnexo(0)}
            >
              <Tooltip title='Processo'>
                <AttachFileIcon />
              </Tooltip>
            </IconButton>
          </Stack>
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
            label='Validade'
            name='contratoLicitacaoValidade'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <SelectControl
            control={control}
            label='Natureza do empenho'
            name='naturezaempenho'
            options={naturezaempenho}
          //disabled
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
            label='Representante'
            name='representanteNome'
            disabled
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
            label='Vigência'
            name='contratoLicitacaoVigencia'
            disabled
            type='date'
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
            label='Data do recebimento do Empenho'
            name='contratoLicitacaoDataEmissao'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 8,
            md: 8,
            xs: 12,
          }}
        >
          <Stack direction='row' alignItems='center' spacing={1}>
            <InputControl
              control={control}
              label='Dados bancários'
              name='contratoLicitacaoBancario'
              disabled
              fullWidth
            />
            <IconButton size='small' onClick={handleOpenDadosBancarios}>
              <Tooltip title='Dados bancários'>
                <AiOutlineInfoCircle />
              </Tooltip>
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
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Prazo de entrega'
            name='contratoLicitacaoPrazo'
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 8,
            md: 8,
            xs: 12,
          }}
        >
          <Stack direction='row' alignItems='center' spacing={1}>
            <InputControl
              control={control}
              label='Documentos'
              name='contratoLicitacaoDoctEfetivo'
              disabled
              fullWidth
            />
            <IconButton size='small' onClick={handleOpenDocumentos}>
              <Tooltip title='Documentos'>
                <AiOutlineInfoCircle />
              </Tooltip>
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
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data limite de entrega'
            name='contratoLicitacaoDataLimite'
            disabled
            type='date'
          />
        </Grid>
      </Grid>
    );
  }

  function handleCloseEmpenhoDocumentoAnexo() {
    setShowModalEmpenhoDocumentoAnexo(-1);
  }

  function handleCloseProcessoAnexo() {
    setShowModalProcessoAnexo(-1);
  }

  function handleCloseEmpenhoContratoItem() {
    setShowModalEmpenhoContratoItem(-1);
  }

  function populateForm(item) {
    if (!item) return;

    setItemCnpjCliente(item);

    setValue('contratoLicitacaoId', item.contratoLicitacaoId);
    setValue('estabelecimentoId', item.estabelecimentoId);
    setValue('modalidadeLicitacaoDescricao', item.modalidadeLicitacaoDescricao);
    setValue(
      'contratoLicitacaoData',
      item.contratoLicitacaoData?.split('T')[0] ?? ''
    );
    setValue('contratoLicitacaoProcesso', item.contratoLicitacaoProcesso);
    setValue('contratoLicitacaoValidade', item.contratoLicitacaoValidade);
    setValue('naturezaempenho', item.naturezaempenho);
    setValue('representanteNome', item.representanteNome);
    setValue(
      'contratoLicitacaoVigencia',
      item.contratoLicitacaoVigencia?.split('T')[0] ?? ''
    );

    setValue('contratoLicitacaoBancario', item.contratoLicitacaoBancario);
    setValue('contratoLicitacaoPrazo', item.contratoLicitacaoPrazo);
    setValue('contratoLicitacaoDoctEfetivo', item.contratoLicitacaoDoctEfetivo);
    setValue(
      'contratoLicitacaoDataLimite',
      item.contratoLicitacaoDataLimite?.split('T')[0] ?? ''
    );
  }

  return (
    <Stack
      direction='column'
      flexGrow={1}
      flexBasis={0}
      gap={'14px'}
      height='100%'
    >
      <Stack>
        <SubHeader
          actions={renderActions}
          goToBackLabel='Voltar'
          goToBackHref='/empenho'
          routerLink={RouterLink}
        />
      </Stack>

      <Stack>
        <CardFilter
          title='Dados do empenho'
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderSingleFilter()}
        />
      </Stack>

      <Stack direction='row' spacing={2}>
        <TextField
          label='Observações do contrato'
          value={observationsContract}
          onChange={(e) => setObservationsContract(e.target.value)}
          multiline
          rows={3}
          fullWidth
        />
        <TextField
          label='Observações do empenho'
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
              color='var(--mui-palette-primary-main)'
            >
              Itens do empenho
            </Typography>
          </Stack>
          <Stack>
            <Stack>
              <Grid
                container
                justifyContent={'center'}
                alignItems={'center'}
                columnSpacing={2}
                flexGrow={1}
                wrap='wrap'
              >
                <Grid
                  size={{
                    lg: 5,
                    md: 5,
                    xs: 12,
                  }}
                >
                  <Stack direction='row' alignItems={'center'} gap={2}>
                    Selecionar itens do Empenho:
                    <IconButton
                      onClick={() => setShowModalEmpenhoContratoItem(0)}
                    >
                      <HiOutlineMagnifyingGlass />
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
                    direction='row'
                    sx={{ height: '100%', paddingTop: '2px' }}
                    gap={2}
                  >
                    <Stack sx={{ height: '100%' }} justifyContent='center'>
                      <InputControl
                        control={control}
                        label='Total de itens'
                        name='MUDAR'
                      />
                    </Stack>
                    <Stack justifyContent='center'>
                      <Stack
                        sx={{
                          height: '34px',
                          background: 'var(--mui-palette-primary-main)',
                          borderRadius: '8px',
                          padding: '0 4px 0 10px',
                        }}
                        alignItems='center'
                        direction='row'
                      >
                        <Stack
                          sx={{
                            color: '#fff',
                            padding: '0 10px 0 0',
                            textWrap: 'nowrap',
                          }}
                          flexWrap='nowrap'
                        >
                          Empenho valor total:
                        </Stack>
                        <Stack
                          sx={{
                            background: '#fff',
                            color: 'var(--mui-palette-primary-main)',
                            padding: '0px 10px',
                            borderRadius: '0px 6px 6px 0px',
                            height: '26px',
                            textWrap: 'nowrap',
                          }}
                        >
                          {formatCurrency(230.0)}
                        </Stack>
                      </Stack>
                    </Stack>
                    <Stack
                      justifyContent='center'
                      sx={{ display: activeFields ? 'flex' : 'none' }}
                    >
                      <Button
                        variant='contained'
                        color='secondary'
                        startIcon={<PiDownloadSimple />}
                      >
                        Exportar
                      </Button>
                    </Stack>
                    <Stack
                      justifyContent='center'
                      alignItems='center'
                      sx={{ display: activeFields ? 'flex' : 'none' }}
                    >
                      <Tooltip
                        title='Visualizar registros de ordem de compra'
                        arrow
                      >
                        <Button variant='contained'>OC</Button>
                      </Tooltip>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>
            </Stack>
            <Stack sx={{ marginTop: 2 }}>
              <AgTable<ItemEmpenho>
                columnDefs={getTableColumns()}
                rowData={data}
                totalCount={count}
                paginationType='infinite'
                onGetData={handleGetData}
                pageSize={pageSize}
                loading={loadingData}
                page={currentPage}
                autoFireFirstTime={false}
                onSelectionChanged={(params) => {
                  const selectedRows = params.api.getSelectedRows();
                  console.log('Selecionados:', selectedRows);
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Box>

      <EmpenhoCNPJ
        open={showModalCNPJ}
        onClose={() => setShowModalCNPJ(false)}
        onSelect={(item) => populateForm(item)}
      />

      <EmpenhoHistorico
        open={showModalHistorico}
        onClose={() => setShowModalHistorico(false)}
      />

      <ProcessoAnexo
        item={showModalProcessoAnexo >= 0 ? data[showModalProcessoAnexo] : null}
        onClose={handleCloseProcessoAnexo}
      />

      <EmpenhoDocumentoAnexo
        item={
          showModalEmpenhoDocumentoAnexo >= 0
            ? data[showModalEmpenhoDocumentoAnexo]
            : null
        }
        onClose={handleCloseEmpenhoDocumentoAnexo}
        anexos={empenhoDocumentoAnexos}
        onAdicionarAnexo={handleAdicionarAnexo}
        onRemoverAnexo={handleRemoverAnexo}
      />

      <EmpenhoContratoItem
        item={
          showModalEmpenhoContratoItem >= 0
            ? data[showModalEmpenhoContratoItem]
            : null
        }
        onClose={handleCloseEmpenhoContratoItem}
      />
    </Stack>
  );
}
