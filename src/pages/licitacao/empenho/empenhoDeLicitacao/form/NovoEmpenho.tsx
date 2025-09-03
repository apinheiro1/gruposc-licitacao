import { RouterLink } from '@/components'
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import AttachFileIcon from '@mui/icons-material/AttachFile'
import {
  Checkbox,
  Grid2 as Grid,
  IconButton,
  Popover,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { Box, Stack } from '@mui/system'
import { useQuery } from '@tanstack/react-query'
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
import NaturezaEmpenhoService from '../../services/NaturezaEmpenhoService';
import NovoEmpenhosService from '../../services/NovoEmpenhosService';
import { EmpenhoCNPJ } from './components/EmpenhoCNPJ';
import { EmpenhoContratoItem } from './components/EmpenhoContratoItem';
import { EmpenhoDocumentoAnexo } from './components/EmpenhoDocumentoAnexo';
import { EmpenhoHistorico } from './components/EmpenhoHistorico';
import { ProcessoAnexo } from './components/ProcessoAnexo';
import { toast } from 'react-toastify';
import EmpenhosService from '../../services/EmpenhosService';
import PedidosVinculadosModal, { PedidosVinculadosParams } from './components/PedidosVinculadosModal'
import { FaturamentoOption, resolveFaturamentoOption, toISO } from './utils/helper'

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
  const [showModalProcessoAnexo, setShowModalProcessoAnexo] = useState(false);
  const [procParams, setProcParams] = useState<{
    contratoLicitacaoId: string;
    clienteId: number;
    estabelecimentoId: string;
    contratoLicitacaoSeq: number;
  } | null>(null);
  const [showModalEmpenhoContratoItem, setShowModalEmpenhoContratoItem] =
    useState(-1);
  const [showModalHistorico, setShowModalHistorico] = useState(false);
  const [showModalCNPJ, setShowModalCNPJ] = useState(false);
  const [itemCnpjCliente, setItemCnpjCliente] = useState<any>(null);
  const [shouldFetchCnpjFaturamento, setShouldFetchCnpjFaturamento] = useState(false);
  const [loadingOC, setLoadingOC] = useState(false);

  const { control, handleSubmit, reset, setValue, getValues } = useForm<any>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState<any>(defaultFilters);

  const [showModalPedidosVinculados, setShowModalPedidosVinculados] = useState(false);
  const [pvParams, setPvParams] = useState<PedidosVinculadosParams | null>(null);
  const [pvTitulo, setPvTitulo] = useState<string | undefined>(undefined);
  const [cnpjDropdownOpened, setCnpjDropdownOpened] = useState(false);
  const [warnedNoCnpj, setWarnedNoCnpj] = useState(false);

  const totals = useMemo(() => {
    const totalQtde = (data ?? []).reduce((acc, r) => acc + Number(r?.Qtde ?? 0), 0);

    const totalValor = (data ?? []).reduce((acc, r) => {
      const valorTotal = Number(r?.ValorTotal);
      if (!isNaN(valorTotal) && valorTotal > 0) return acc + valorTotal;

      const v = Number(r?.Valor ?? 0);
      const q = Number(r?.Qtde ?? 0);
      return acc + (v * q);
    }, 0);

    return { totalQtde, totalValor };
  }, [data]);


  useEffect(() => {
    setData([]);
    setCount(0);
  }, [filters]);

  useEffect(() => {
    setWarnedNoCnpj(false);
    setCnpjDropdownOpened(false);
  }, [itemCnpjCliente?.contratoLicitacaoId]);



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

  const {
    data: cnpjFaturemento,
    isFetched,
    isSuccess,
  } = useQuery<FaturamentoOption[]>({
    queryKey: [
      'cnpjFaturemento',
      itemCnpjCliente?.contratoLicitacaoId,
      itemCnpjCliente?.clienteId,
      itemCnpjCliente?.estabelecimentoId,
      itemCnpjCliente?.contratoLicitacaoSeq,
    ],
    queryFn: async () => {
      try {
        const res = await EmpenhosService.cnpjFaturamento({
          clienteId: itemCnpjCliente.clienteId,
          estabelecimentoId: itemCnpjCliente.estabelecimentoId,
          clienteIdFaturamento: itemCnpjCliente.clienteIdFaturamento,
          contratoLicitacaoId: itemCnpjCliente.contratoLicitacaoId,
          contratoLicitacaoSeq: itemCnpjCliente.contratoLicitacaoSeq,
          pageSize: 50,
          pageNumber: 0,
        });
        const raw = Array.isArray(res?.data) ? res.data : [];
        return raw.map((item: any) => ({
          label: item.descricao,
          value: Number(item.clienteIdFaturamento),
          cnpj: String(item.clienteCNPJ),
          razaoSocial: String(item.clienteRazaoSocial),
        }));
      } catch (err: any) {
        if (err?.response?.status === 204) return [];
        throw err;
      }
    },
    enabled: shouldFetchCnpjFaturamento && !!itemCnpjCliente,
  });



  useEffect(() => {
    setCnpjDropdownOpened(false);
    setWarnedNoCnpj(false);
  }, [
    itemCnpjCliente?.contratoLicitacaoId,
    itemCnpjCliente?.clienteId,
    itemCnpjCliente?.estabelecimentoId,
    itemCnpjCliente?.contratoLicitacaoSeq,
  ]);

  useEffect(() => {
    if (!cnpjDropdownOpened || warnedNoCnpj || !isFetched) return;

    if (isSuccess && (cnpjFaturemento?.length ?? 0) === 0) {
      toast.warning('Este contrato não possui CNPJ de faturamento cadastrado.');
      setWarnedNoCnpj(true);
    }
  }, [cnpjDropdownOpened, warnedNoCnpj, isFetched, isSuccess, cnpjFaturemento]);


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


  const onSubmit = async (form: any) => {
    if (!itemCnpjCliente) {
      toast.error('Selecione um CNPJ/Contrato antes de salvar.');
      return;
    }
    if (!data?.length) {
      toast.error('Adicione itens do empenho.');
      return;
    }
    const selectedFaturamento = resolveFaturamentoOption(cnpjFaturemento, getValues('clienteIdERP'));

    const empenho = {
      contratoLicitacaoId: String(form.contratoLicitacaoId || itemCnpjCliente.contratoLicitacaoId),
      clienteId: Number(itemCnpjCliente.clienteId),
      estabelecimentoId: String(itemCnpjCliente.estabelecimentoId),
      contratoLicitacaoSeq: Number(itemCnpjCliente.contratoLicitacaoSeq),
      empenhoCodigoId: String(form.propostaIdOrigem || ''),
      tipoPedidoId: String(itemCnpjCliente.tipoPedidoId || '1'),
      clienteIdFaturamento: Number(selectedFaturamento?.value ?? 0),
      empenhoStatusId: String(itemCnpjCliente.contratoStatusId || 'EmAndamento'),
      empenhoData: new Date().toISOString(),
      empenhoObservacao: String(observationsCommitment || ''),
      usuarioId: String(itemCnpjCliente.usuarioId || 'ADMINISTRADOR'),
      empenhoDataEmissao: toISO(form.contratoLicitacaoDataEmissao),
      empenhoDataLimiteEntrega: toISO(form.contratoLicitacaoDataLimite),
      empenhoOCGerada: false,
      clienteCNPJFaturamento: String(itemCnpjCliente.clienteCNPJ || ''),
    };


    const itens = data.map((r: any) => {
      const end = r.__enderecoSelecionado || {};
      return {
        itemId: String(r.Codigo),

        tipoEnderecoId: end.tipoEnderecoId ?? undefined,
        empenhoGradeSeq: end.clienteEnderecoSeq ?? undefined,
        clienteEnderecoSeq: end.clienteEnderecoSeq ?? undefined,

        empenhoItemQtd: Number(r.Qtde ?? 0),
        empenhoItemQtdeValor: Number(r.Valor ?? 0),

        usuarioIdAprovacao: undefined,
        empenhoMotivoAprovacao: undefined,
        empenhoDataAprovacao: undefined,
        empenhoItemValidado: false,

        ordemCompraNumero: undefined,
        ordemCompraData: undefined,
        ordemCompraUsuarioId: undefined,
        ordemCompraGerada: false,

        empenhoSituacao: undefined,

        aproFinUsuarioIdAprovacao: undefined,
        aproFinMotivoAprovacao: undefined,
        aproFinDataAprovacao: undefined,

        empenhoItemTravado: false,

        nfDevolucao: String(r.NFDevolucao || ''),
        precoCompra: Number(r.precoCompra ?? 0),
        descontoCap: Number(r.descontoCap ?? 0),

        contratoLicitacaoId: empenho.contratoLicitacaoId,
        clienteId: empenho.clienteId,
        estabelecimentoId: empenho.estabelecimentoId,
        contratoLicitacaoSeq: empenho.contratoLicitacaoSeq,
        empenhoCodigoId: empenho.empenhoCodigoId || '',
        tipoPedidoId: empenho.tipoPedidoId || '',
        clienteIdFaturamento: empenho.clienteIdFaturamento || 0,
        empenhoStatusId: empenho.empenhoStatusId || 'EmAndamento',
      };
    });


    const documentos = (empenhoDocumentoAnexos || []).map(a => ({
      empenhoDoctoNomeArquivo: a.nome || a.empenhoDoctoNomeArquivo || '',
      empenhoDoctoExtensao: (a.ext || a.empenhoDoctoExtensao || '').replace(/^\./, ''),
      empenhoDoctObservacoes: a.observacoes ?? a.empenhoDoctObservacoes ?? '',
    }));

    await NovoEmpenhosService.salvarEmpenho({ empenho, itens, documentos });
    toast.success('Empenho salvo com sucesso!');
  };


  const actions = (
    <>
      <Button component={RouterLink} href='/empenho' variant='outlined' color='primary'>
        Cancelar
      </Button>
      <Button variant='contained' color='primary' onClick={handleSubmit(onSubmit)}>
        Salvar
      </Button>
    </>
  );

  function handleOpenProcessoAnexo() {
    if (!itemCnpjCliente) {
      toast.error('Selecione um CNPJ/Contrato antes de abrir os documentos.');
      return;
    }
    setProcParams({
      contratoLicitacaoId: String(itemCnpjCliente.contratoLicitacaoId),
      clienteId: Number(itemCnpjCliente.clienteId),
      estabelecimentoId: String(itemCnpjCliente.estabelecimentoId),
      contratoLicitacaoSeq: Number(itemCnpjCliente.contratoLicitacaoSeq),
    });
    setShowModalProcessoAnexo(true);
  }

  function handleRemoveEmpenhoItem(row: any) {
    setData((prev) => {
      const next = prev.filter((r: any) => String(r.Codigo) !== String(row.Codigo));
      setCount(next.length);
      return next;
    });
    toast.info(`Item ${row?.Codigo ?? ''} removido.`);
  }

  async function handleGerarOC() {
    try {
      if (!itemCnpjCliente) {
        toast.error('Selecione um CNPJ/Contrato antes de gerar OC.');
        return;
      }
      if (!data?.length) {
        toast.error('Inclua ao menos um item antes de gerar OC.');
        return;
      }
      const selected = resolveFaturamentoOption(cnpjFaturemento, getValues('clienteIdERP'));
      if (!selected) {
        toast.error('Selecione um CNPJ de faturamento válido na lista.');
        return;
      }

      setLoadingOC(true);

      const payload = data.map((r: any) => ({
        estabelecimentoId: String(itemCnpjCliente.estabelecimentoId),
        itemId: String(r.Codigo),
        empenhoItemQtd: Number(r.Qtde ?? 0),

        tipoEnderecoId: r.__enderecoSelecionado?.tipoEnderecoId ?? undefined,
        usuarioId: String(itemCnpjCliente.usuarioId || 'ADMINISTRADOR'),
        contratoLicitacaoId: String(itemCnpjCliente.contratoLicitacaoId),
        clienteId: Number(itemCnpjCliente.clienteId),
        contratoLicitacaoSeq: Number(itemCnpjCliente.contratoLicitacaoSeq),
        empenhoCodigoId: String(getValues('propostaIdOrigem') || ''),
        tipoPedidoId: String(itemCnpjCliente.tipoPedidoId || 'NORMAL'),

        clienteIdFaturamento: Number(selected.value),

        empenhoGradeSeq: r.__enderecoSelecionado?.clienteEnderecoSeq
          ? String(r.__enderecoSelecionado?.clienteEnderecoSeq)
          : undefined,

        nfDevolucao: String(r.NFDevolucao || ''),
        descontoCap: Number(r.descontoCap ?? 0),
        precoCompra: Number(r.precoCompra ?? 0),

        cnpjFaturamento: String(selected.cnpj),
        contratoClienteNome: String(selected.razaoSocial),
      }));

      await NovoEmpenhosService.gerarOC(payload);
      toast.success('Ordem de Compra gerada com sucesso!');
    } catch (e: any) {
      const status = e?.response?.status;
      toast.error(`Erro ao gerar OC${status ? ` (${status})` : ''}.`);
    } finally {
      setLoadingOC(false);
    }
  }

  function handleOpenEmpenhoContratoItem() {
    if (!itemCnpjCliente) {
      toast.error('Selecione um CNPJ/Contrato antes.');
      return;
    }

    const selected = resolveFaturamentoOption(cnpjFaturemento, getValues('clienteIdERP'));
    if (!selected) {
      toast.warning('Selecione um CNPJ de faturamento válido antes de adicionar itens do empenho.');
      return;
    }

    setShowModalEmpenhoContratoItem(0);
  }

  const handleOpenEmpenhoDocumentoAnexoModal = () => {
    const cliente = getValues('clienteIdERP') ?? itemCnpjCliente?.clienteIdFaturamento;
    const natureza = getValues('naturezaempenho');
    const contrato = getValues('contratoLicitacaoId') ?? itemCnpjCliente?.contratoLicitacaoId;
    const doc = getValues('propostaIdOrigem');

    if (cliente && natureza != null && contrato && doc) {
      setShowModalEmpenhoDocumentoAnexo(0);
    } else {
      toast.error('Selecione um CNPJ de faturamento, natureza de empenho, contrato de licitação e informe o Empenho/Documento.');
    }
  };



  function handleOpenPedidosVinculados(row: any) {
    if (!itemCnpjCliente) {
      toast.error('Selecione um CNPJ/Contrato antes.');
      return;
    }

    const selected = resolveFaturamentoOption(cnpjFaturemento, getValues('clienteIdERP'));
    if (!selected) {
      toast.error('Selecione um CNPJ de faturamento válido na lista.');
      return;
    }

    const params: PedidosVinculadosParams = {
      clienteId: Number(itemCnpjCliente.clienteId),
      contratoLicitacaoSeq: Number(itemCnpjCliente.contratoLicitacaoSeq),
      clienteIdFaturamento: Number(selected.value),
      itemId: String(row.Codigo),
      contratoLicitacaoId: String(itemCnpjCliente.contratoLicitacaoId),
      estabelecimentoId: String(itemCnpjCliente.estabelecimentoId),
      empenhoCodigoId: (getValues('propostaIdOrigem') || '') || undefined,
      tipoPedidoId: String(itemCnpjCliente.tipoPedidoId || 'NORMAL'),
      tipoEnderecoId: row.__enderecoSelecionado?.tipoEnderecoId ?? undefined,
    };

    setPvParams(params);
    setPvTitulo(`${row.Codigo} - ${row.Descricao}`);
    setShowModalPedidosVinculados(true);
  }



  function getTableColumns() {
    const columns: AgColDef<any>[] = [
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
        cellRenderer: ({ data: row }) => (
          <Stack direction="row" gap="4px" justifyContent="center" alignItems="center">
            <IconButton onClick={() => handleOpenPedidosVinculados(row)}>
              <HiOutlineMagnifyingGlass />
            </IconButton>
          </Stack>
        ),
      },

      {
        colId: 'acaoRemover',
        headerName: '',
        cellRenderer: ({ data: row }) => (
          <Stack direction="row" gap="4px" justifyContent="center" alignItems="center">
            <IconButton onClick={() => handleRemoveEmpenhoItem(row)} aria-label="Remover">
              <BsTrashFill size={25} />
            </IconButton>
          </Stack>
        ),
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

  const handleAdicionarAnexo = (novoAnexo: any) => {
    setEmpenhoDocumentoAnexos(prev => [...prev, novoAnexo]);
  };

  const handleRemoverAnexo = (id: number) => {
    setEmpenhoDocumentoAnexos(prev => prev.filter(anexo => anexo.id !== id));
  };


  function handleAddEmpenhoItems(itemsFromModal: any[]) {
    setData(prev => {
      const byId = new Map(prev.map((p: any) => [String(p.Codigo), p]));
      for (const m of itemsFromModal) {
        const key = String(m.Codigo);
        if (byId.has(key)) {
          byId.set(key, { ...byId.get(key), ...m });
        } else {
          byId.set(key, m);
        }
      }
      return Array.from(byId.values());
    });
    setCount(prev => {
      return new Set(itemsFromModal.map(i => String(i.Codigo))).size;
    });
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
            label="CNPJ de faturamento"
            name="clienteIdERP"
            options={cnpjFaturemento || []}
            onFocus={() => {
              setCnpjDropdownOpened(true);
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
            <IconButton size="small" onClick={handleOpenProcessoAnexo}>
              <Tooltip title="Processo">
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

  function TotalPill({
    label,
    value,
    money = false,
  }: { label: string; value: number; money?: boolean }) {
    return (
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
          {label}:
        </Stack>
        <Stack
          sx={{
            background: '#fff',
            color: 'var(--mui-palette-primary-main)',
            padding: '0px 10px',
            borderRadius: '0px 6px 6px 0px',
            height: '26px',
            textWrap: 'nowrap',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {money
            ? formatCurrency(value || 0)
            : new Intl.NumberFormat('pt-BR').format(value || 0)}
        </Stack>
      </Stack>
    );
  }


  function handleCloseEmpenhoDocumentoAnexo() {
    setShowModalEmpenhoDocumentoAnexo(-1);
  }

  function handleCloseProcessoAnexo() {
    setShowModalProcessoAnexo(false);
  }

  function handleCloseEmpenhoContratoItem() {
    setShowModalEmpenhoContratoItem(-1);
  }

  function populateForm(item) {
    if (!item) return;

    setItemCnpjCliente({ ...item });

    setValue('contratoLicitacaoId', item.contratoLicitacaoId);
    setValue('estabelecimentoId', item.estabelecimentoId);
    setValue('modalidadeLicitacaoDescricao', item.modalidadeLicitacaoDescricao);
    setValue('contratoLicitacaoData', item.contratoLicitacaoData?.split('T')[0] ?? '');
    setValue('contratoLicitacaoProcesso', item.contratoLicitacaoProcesso);
    setValue('contratoLicitacaoValidade', item.contratoLicitacaoValidade);
    setValue('representanteNome', item.representanteNome);
    setValue('contratoLicitacaoVigencia', item.contratoLicitacaoVigencia?.split('T')[0] ?? '');
    setValue('contratoLicitacaoBancario', item.contratoLicitacaoBancario);
    setValue('contratoLicitacaoPrazo', item.contratoLicitacaoPrazo);
    setValue('contratoLicitacaoDoctEfetivo', item.contratoLicitacaoDoctEfetivo);
    setValue('contratoLicitacaoDataLimite', item.contratoLicitacaoDataLimite?.split('T')[0] ?? '');


    const naturezaValue =
      item.naturezaId ?? item.naturezaempenho ?? null;
    setValue('naturezaempenho', naturezaValue != null ? Number(naturezaValue) : null);
    if (item.clienteIdERP != null) {
      setValue('clienteIdERP', Number(item.clienteIdERP));
    }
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
          actions={actions}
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
                    <IconButton onClick={handleOpenEmpenhoContratoItem}>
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
                      <TotalPill label='Total de itens' value={totals.totalQtde} />
                    </Stack>
                    <Stack justifyContent='center'>
                      <TotalPill label='Empenho valor total' value={totals.totalValor} money />
                    </Stack>

                    <Stack
                      justifyContent='center'
                      alignItems='center'
                      sx={{ display: 'flex' }}
                    >
                      <Tooltip
                        title='Visualizar registros de ordem de compra'
                        arrow
                      >
                        <span>
                          <Button
                            variant='contained'
                            disabled={loadingOC}
                            onClick={handleGerarOC}
                          >
                            {loadingOC ? 'Gerando...' : 'OC'}
                          </Button>
                        </span>
                      </Tooltip>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>
            </Stack>
            <Stack sx={{ marginTop: 2 }}>
              <AgTable<any>
                columnDefs={getTableColumns()}
                rowData={data}
                totalCount={count}
                paginationType='infinite'
                pageSize={pageSize}
                loading={loadingData}
                page={currentPage}
                autoFireFirstTime={false}
                onSelectionChanged={(params) => {
                  const selectedRows = params.api.getSelectedRows();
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
        open={showModalProcessoAnexo}
        onClose={handleCloseProcessoAnexo}
        params={procParams}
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
        dataEmpenhoList={itemCnpjCliente}
        onAddItems={handleAddEmpenhoItems}
      />

      <PedidosVinculadosModal
        open={showModalPedidosVinculados}
        onClose={() => setShowModalPedidosVinculados(false)}
        params={pvParams ?? undefined}
        titulo={pvTitulo}
      />
    </Stack>
  );
}
