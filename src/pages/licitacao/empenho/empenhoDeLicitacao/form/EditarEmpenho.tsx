import { RouterLink } from "@/components"
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent"
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { sumByField } from '@/utils/sumByField'
import AttachFileIcon from "@mui/icons-material/AttachFile"
import {
  Checkbox,
  Grid2 as Grid,
  IconButton,
  Popover,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material"
import { Box, Stack } from "@mui/system"
import { useQuery } from "@tanstack/react-query"
import {
  AgColDef,
  AgTable,
  Button,
  Card,
  CardFilter,
  DialogConfirm,
  formatCurrency,
  InputControl,
  SelectControl,
  SelectOptionType,
  SubHeader
} from "gruposc-ui"
import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { AiOutlineInfoCircle } from "react-icons/ai"
import { BsTrashFill } from "react-icons/bs"
import { FaRegThumbsUp } from 'react-icons/fa'
import { FcCancel } from 'react-icons/fc'
import { HiOutlineMagnifyingGlass } from "react-icons/hi2"
import { PiDownloadSimple } from "react-icons/pi"
import { useLocation } from "react-router"
import { toast } from "react-toastify"
import EmpenhosService from '../../services/EmpenhosService'
import NaturezaEmpenhoService from "../../services/NaturezaEmpenhoService"
import { ItemEmpenho } from "../../types/EmpenhoTypes"
import { AprovadorEmpenho } from './components/AprovadorEmpenho'
import { CancelEmpenhoDialog } from "./components/CancelEmpenhoDialog"
import { EmpenhoDescricaoAprovadorModal } from "./components/DescricaoAprovadorModal"
import { EmpenhoCNPJ } from "./components/EmpenhoCNPJ"
import { EmpenhoContratoItem } from "./components/EmpenhoContratoItem"
import { EmpenhoDocumentoAnexoDetalhar } from "./components/EmpenhoDocumentoAnexoDetalhar"
import { EmpenhoHistorico } from "./components/EmpenhoHistorico"
import { EmpenhoOcModal } from "./components/OrdemDeCompraModal"
import { EmpenhoSaveButton } from "./components/SaveButton"
import { VisualizarPedidos } from './components/VisualizarPedidos'
import { useProcessoAnexoModal } from "./hooks/useProcessoAnexoModal"

const defaultFilters: any = {
  dataInicio: undefined,
  contratoLicitacaoId: '',
  lojaFormatada: '',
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

export function EditarEmpenhoDeLicitacao() {
  useDispatchRouteChangeEvent({ data: { title: "Dados do Empenho" } });

  const location = useLocation();
  const dataEmpenhoList = location.state?.dataEmpenhoList;

  const pageSize = 50;
  const [anchorElDadosBancarios, setAnchorElDadosBancarios] =
    useState<null | HTMLElement>(null);
  const openDadosBancarios = Boolean(anchorElDadosBancarios);
  const [anchorElDocumentos, setAnchorElDocumentos] =
    useState<null | HTMLElement>(null);
  const openDocumentos = Boolean(anchorElDocumentos);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [observationsContract, setObservationsContract] = useState("");
  const [observationsCommitment, setObservationsCommitment] = useState("");
  const [activeFields, setActiveFields] = useState(true);
  const [showModalEmpenhoDocumentoAnexo, setShowModalEmpenhoDocumentoAnexo] =
    useState(false);
  const [showModalProcessoAnexo, setShowModalProcessoAnexo] = useState(-1);
  const [showModalEmpenhoContratoItem, setShowModalEmpenhoContratoItem] =
    useState(-1);
  const [showModalHistorico, setShowModalHistorico] = useState(false);
  const [showModalCNPJ, setShowModalCNPJ] = useState(false);
  const [totalEmpenhoItemQtdeValor, setTotalEmpenhoItemQtdeValor] = useState(0);
  const [itemSaldoEmpenho, setItemSaldoEmpenho] = useState(0);
  const [canDelete, setCanDelete] = useState(true);
  const [showModalVisualizarPedidos, setShowModalVisualizarPedidos] = useState(false);
  const [openDialogConfirm, setOpenDialogConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<ItemEmpenho | null>(null);
  const [itensEmpenhoAprovar, setItensEmpenhoAprovar] = useState([]);
  const { openProcessoAnexo, ProcessoAnexoModal } = useProcessoAnexoModal();
  const [openDialogCancel, setOpenDialogCancel] = useState(false);
  const [openAprovadorEmpenho, setOpenAprovadorEmpenho] = useState(false);
  const [statusSupervisor, setStatusSupervisor] = useState(false);

  const [items, setItems] = useState<any[]>([]);
  const [empenhoDocumentoAnexos, setEmpenhoDocumentoAnexos] = useState<any[]>([]);
  const [openModalOc, setOpenModalOc] = useState(false);
  const [selectedOcItem, setSelectedOcItem] = useState<ItemEmpenho | null>(null);

  const [openModalDescricaoAprovador, setOpenModalDescricaoAprovador] = useState(false);
  const [selectedAprovadorItem, setSelectedAprovadorItem] = useState<ItemEmpenho | null>(null);
  const [itemSelecionarItensIndividual, setItemSelecionarItensIndividual] = useState(null);



  const { getValues, control, handleSubmit, reset, setValue } = useForm({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    handleGetData(1);
    setData([]);
    setCount(0);
  }, [filters]);

  useEffect(() => {
    if (!dataEmpenhoList) return;

    setStatusSupervisor(dataEmpenhoList.statusEmpenho === 'SUPERVISOR');
    setCanDelete(dataEmpenhoList.statusFinanceiro === 'ENCERRADO' ? false : true);

    populateForm(dataEmpenhoList);

    if (Array.isArray(dataEmpenhoList.itens)) {
      setData(dataEmpenhoList.itens);
      setItems(dataEmpenhoList.itens);
      setCount(dataEmpenhoList.itens.length);
      setLoadingData(false);
    }
  }, [dataEmpenhoList]);

  useEffect(() => {
    if (dataEmpenhoList) {
      EmpenhosService.carregaDadosAnexoEmpenho({
        contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
        clienteId: dataEmpenhoList.clienteId,
        estabelecimentoId: dataEmpenhoList.estabelecimentoId,
        contratoLicitacaoSeq: dataEmpenhoList.contratoLicitacaoSeq,
        tipoPedidoId: Number(dataEmpenhoList.tipoPedidoId),
        empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
        clienteIdFaturamento: dataEmpenhoList.clienteIdFaturamento,
      }).then(res => {
        setEmpenhoDocumentoAnexos(res.data ?? []);
      }).catch(err => {
        console.error("Erro ao carregar anexos:", err);
      });
    }
  }, [dataEmpenhoList]);

  useEffect(() => {
    if (!dataEmpenhoList || !Array.isArray(items) || items.length === 0) return;


    const needsNormalize = items.some((it: any) =>
      it?.contratoLicitacaoFaturamento ||
      it?.clienteId == null ||
      it?.tipoPedidoId == null ||
      it?.empenhoCodigoId == null ||
      it?.empenhoStatusId == null ||
      it?.estabelecimentoId == null ||
      it?.contratoLicitacaoId == null
    );

    if (!needsNormalize) return;

    const next = items.map((it: any) => {
      const { contratoLicitacaoFaturamento, ...rest } = it || {};
      const nestedFat =
        Array.isArray(contratoLicitacaoFaturamento) && contratoLicitacaoFaturamento[0]
          ? contratoLicitacaoFaturamento[0]
          : {};

      return {
        ...rest,

        clienteId: Number(dataEmpenhoList?.clienteId) || undefined,
        tipoPedidoId: String(dataEmpenhoList?.tipoPedidoId) || undefined,
        empenhoCodigoId: String(dataEmpenhoList?.empenhoCodigoId ?? ""),
        empenhoStatusId: String(dataEmpenhoList?.statusEmpenho ?? ""),
        estabelecimentoId: String(dataEmpenhoList?.estabelecimentoId ?? ""),
        contratoLicitacaoId: String(dataEmpenhoList?.contratoLicitacaoId ?? ""),
        contratoLicitacaoSeq: Number(dataEmpenhoList?.contratoLicitacaoSeq) || undefined,

        clienteIdFaturamento:
          Number(rest?.clienteIdFaturamento ??
            nestedFat?.clienteIdFaturamento ??
            dataEmpenhoList?.clienteIdFaturamento) || undefined,

        clienteCNPJFaturamento:
          rest?.clienteCNPJFaturamento ??
          nestedFat?.clienteCNPJ ??
          dataEmpenhoList?.clienteCNPJFaturamento,

        clienteRazaoSocialFaturamento:
          rest?.clienteRazaoSocialFaturamento ??
          nestedFat?.clienteRazaoSocial ??
          dataEmpenhoList?.clienteRazaoSocialFaturamento,
        usuarioId: String(dataEmpenhoList?.emissor ?? dataEmpenhoList?.usuarioId ?? "ADMINISTRADOR"),

        empenhoGradeSeq: rest?.empenhoGradeSeq != null ? Number(rest.empenhoGradeSeq) : undefined,
        clienteEnderecoSeq: rest?.clienteEnderecoSeq != null ? Number(rest.clienteEnderecoSeq) : undefined,

        empenhoItemQtd: rest?.empenhoItemQtd != null ? Number(rest.empenhoItemQtd) : undefined,
        empenhoItemSaldo: rest?.empenhoItemSaldo != null ? Number(rest.empenhoItemSaldo) : undefined,
        empenhoItemQtdeValor: rest?.empenhoItemQtdeValor != null ? Number(rest.empenhoItemQtdeValor) : undefined,
        itemSaldoContrato: rest?.itemSaldoContrato != null ? Number(rest.itemSaldoContrato) : undefined,
        quantidadeLiberada: rest?.quantidadeLiberada != null ? Number(rest.quantidadeLiberada) : undefined,
      };
    });

    setItems(next);
  }, [items, dataEmpenhoList]);


  const { data: naturezaempenho } = useQuery<SelectOptionType[]>({
    queryKey: ["naturezaempenho"],
    queryFn: () =>
      NaturezaEmpenhoService.list().then((res) =>
        res.data.map((item) => ({
          label: `${item.naturezaId} - ${item.descricao}`,
          value: item.naturezaId,
        }))
      ),
  });

  function handleHistorico() {
    if (activeFields) {
      setShowModalHistorico(true);
      return;
    }

    toast.error(
      "Erro tentando mostrar historico da proposta"
    );
  }

  const renderActions = useMemo(() => {
    return (
      <>
        <Button
          component={RouterLink}
          href='/empenho/novo'
          variant='outlined'
          color='primary'
        >
          Limpar
        </Button>
        <Button
          variant='contained'
          color='primary'
          onClick={() => handleHistorico()}
        >
          Histórico
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setOpenDialogCancel(true)}
        >
          Cancelar
        </Button>
        <EmpenhoSaveButton
          empenho={{
            ...dataEmpenhoList,
            usuarioId: String(dataEmpenhoList?.emissor),
            empenhoStatusId: String(dataEmpenhoList?.statusEmpenho),
          }}
          itens={items}
          documentos={empenhoDocumentoAnexos}
          saveLabel="Salvar"
          getValues={getValues}
          onSuccess={() => {
            reset(defaultFilters)
          }}
          onError={(err) => {
            console.error(err)
            toast.error('Erro ao salvar empenho')
          }}
        />
      </>
    );
  }, [items, empenhoDocumentoAnexos, dataEmpenhoList]);

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await EmpenhosService.detalharItensEmpenho({
        empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
        contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
        contratoLicitacaoSeq: dataEmpenhoList.contratoLicitacaoSeq,
        estabelecimentoId: dataEmpenhoList.estabelecimentoId,
        clienteId: dataEmpenhoList.clienteId,
        clienteIdFaturamento: dataEmpenhoList.clienteIdFaturamento,
        tipoPedidoId: dataEmpenhoList.tipoPedidoId,
      });

      const _totalEmpenhoItemQtdeValor = sumByField(response.data, "empenhoItemQtdeValor");
      const _itemSaldoEmpenho = sumByField(response.data, "itemSaldoEmpenho");
      setTotalEmpenhoItemQtdeValor(_totalEmpenhoItemQtdeValor)
      setItemSaldoEmpenho(_itemSaldoEmpenho)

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
      setItems(newData);
      setCount(newCount);
      setLoadingData(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  function handleVisualizarPedidos(params) {
    setShowModalVisualizarPedidos(true)
  }

  function hadleModalConfirmDeleteItem(item: ItemEmpenho) {
    setItemToDelete(item);
    setOpenDialogConfirm(true);
  }

  const handleCancel = () => {
    setOpenDialogConfirm(false);
    setItemToDelete(null);
  };

  const handleConfirm = () => {
    if (itemToDelete) {
      deleteItemEmpenho(itemToDelete);
    }
    setOpenDialogConfirm(false);
    setItemToDelete(null);
  };

  function renderModalConfirm() {
    return (
      <DialogConfirm
        open={openDialogConfirm}
        title="Confirmar"
        description="Deseja realmente excluir este item?"
        buttonCancelText="Cancelar"
        buttonConfirmText="Confirmar"
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    );
  }

  async function deleteItemEmpenho(item) {
    try {
      await EmpenhosService.deleteGradeItem({
        contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
        clienteId: dataEmpenhoList.clienteId,
        estabelecimentoId: dataEmpenhoList.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
        tipoPedidoId: dataEmpenhoList.tipoPedidoId,
        clienteIdFaturamento: dataEmpenhoList.clienteIdFaturamento,
        itemId: item.itemId,
        usuarioId: dataEmpenhoList.usuarioId,
      })

      setItems((prev) => prev.filter((row) => row.empenhoGradeSeq !== item.empenhoGradeSeq));
      setData((prev) => prev.filter((row) => row.empenhoGradeSeq !== item.empenhoGradeSeq));

    } catch (error) {
      console.error("Erro ao excluir item:", error);
    }
  }

  function checkStatusAprovador() {
    if (statusSupervisor) {
      setOpenAprovadorEmpenho(true)
      return
    }

    return toast.warn('Nenhum item com valor não aprovado!')
  }

  const AprovadorItensHeader = () => (
    <Stack direction="row" alignItems="center" spacing={1}>
      <IconButton onClick={() => checkStatusAprovador}>
        <Tooltip title='Aprovar tudo'>
          <FaRegThumbsUp />
        </Tooltip>
      </IconButton>
    </Stack>
  );

  function handleAprovadorItenmEmpenho(item) {
    checkStatusAprovador()
    setItemSelecionarItensIndividual(item)
  }

  function handleOpenProcessoAnexo() {
    openProcessoAnexo({
      contratoLicitacaoId: String(dataEmpenhoList.contratoLicitacaoId),
      clienteId: Number(dataEmpenhoList.clienteId),
      estabelecimentoId: String(dataEmpenhoList.estabelecimentoId),
      contratoLicitacaoSeq: Number(dataEmpenhoList.contratoLicitacaoSeq),
    });
  }

  function getTableColumns() {
    const columns: AgColDef<ItemEmpenho>[] = [
      {
        field: "itemId",
        headerName: "",
        maxWidth: 50,
        minWidth: 50,
        checkboxSelection: (params) =>
          params.data?.empenhoGradeSeq !== "0",
        headerCheckboxSelection: true,
      },
      {
        field: "empenhoItemTravado",
        headerName: "Travar Item",
        minWidth: 110,
        cellRenderer: (params) => {
          const { data: row } = params;

          const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = event.target.checked;

            const payload = {
              empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
              contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
              contratoLicitacaoSeq: row.contratoLicitacaoSeq,
              clienteId: dataEmpenhoList.clienteId,
              clienteIdFaturamento: dataEmpenhoList.clienteIdFaturamento,
              estabelecimentoId: dataEmpenhoList.estabelecimentoId,
              tipoPedidoId: dataEmpenhoList.tipoPedidoId,
              itemId: row.itemId,
              tipoEnderecoId: row.tipoEnderecoId,
              empenhoGradeSeq: row.empenhoGradeSeq,
              travar: newValue,
              usuarioId: "ADMINISTRADOR",
              empenhoSituacao: row.empenhoSituacao,
            };


            try {
              await EmpenhosService.travarItem(payload);
              params.node.setDataValue("empenhoItemTravado", newValue);
            } catch (error) {
              console.error("Erro ao atualizar item:", error);
            }
          };

          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              marginTop='10px'
            >
              <Checkbox
                checked={row.empenhoItemTravado}
                onChange={handleChange}
              />
            </Box>
          );
        },
      },
      { field: "codigoSap", headerName: "Código", minWidth: 120 },
      { field: "itemDescricao", headerName: "Descrição", minWidth: 300 },
      { field: "fabricanteNome", headerName: "Fabricante", minWidth: 250 },
      { field: "empenhoItemQtd", headerName: "Qtde" },
      { field: "quantidadeLiberada", headerName: "Qtde Liberada", minWidth: 150 },
      { field: "itemSaldoEmpenho", headerName: "Saldo Empenho", minWidth: 150 },
      {
        field: "empenhoItemSaldo", headerName: "Valor",
        cellRenderer: ({ value }) => {
          const numberValue = Number(value);

          if (isNaN(numberValue)) return "R$ 0,00";

          return numberValue.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          });
        },
        minWidth: 150
      },
      {
        field: "empenhoItemQtdeValor", headerName: "Valor Total", minWidth: 150,
        cellRenderer: ({ value }) => {
          const numberValue = Number(value);

          if (isNaN(numberValue)) return "R$ 0,00";

          return numberValue.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          });
        },
      },
      { field: "itemSaldoContrato", headerName: "Saldo Contrato", minWidth: 150 },
      { field: "nfDevolucao", headerName: "NF Devolução", minWidth: 150 },
      {
        field: "enderecoDeEntrega",
        headerName: "Endereço de Entrega",
        minWidth: 300,
      },
      { field: "empenhoSituacao", headerName: "Status", minWidth: 180 },
      { field: "ordemCompraNumero", headerName: "OC", minWidth: 100 },
      {
        field: "acoes", headerComponent: AprovadorItensHeader, minWidth: 100,
        cellRenderer: ({ data: row }) => (
          <Stack direction="row" alignItems="center" spacing={1}>
            {statusSupervisor && (
              <IconButton size="small" onClick={() => handleAprovadorItenmEmpenho(row)}>
                <Tooltip title="Aprovar">
                  <FaRegThumbsUp />
                </Tooltip>
              </IconButton>
            )}
          </Stack>
        )
      },
      {
        field: "ordemCompraNumero",
        headerName: "OC",
        minWidth: 100,
        cellRenderer: ({ value, data: row }) => (
          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              setSelectedOcItem(row);
              setOpenModalOc(true);
            }}
          >
            {value || "—"}
          </Button>
        ),
      },
      {
        field: "acoes",
        headerName: "",
        cellRenderer: ({ data: row }) => {
          return (
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <IconButton>
                <Tooltip title='Visualizar pedidos'>
                  <HiOutlineMagnifyingGlass onClick={() => handleVisualizarPedidos(row)} />
                </Tooltip>
              </IconButton>
            </Stack>
          );
        },
      },
      {
        field: "acoes",
        headerName: "",
        cellRenderer: ({ data: row }) => {
          return (
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <IconButton>
                {!canDelete ? (
                  <Tooltip title="Excluir">
                    <FcCancel />
                  </Tooltip>
                ) : (
                  <Tooltip title="Excluir">
                    <BsTrashFill onClick={() => hadleModalConfirmDeleteItem(row)} size={22} />
                  </Tooltip>
                )}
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
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 2,
            md: 2,
            xs: 12,
          }}
        >
          <Stack direction='row' spacing={1}>
            <Typography fontWeight='bold'>CNPJ:</Typography>
            {dataEmpenhoList.clienteCNPJFaturamento}
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 7,
            md: 7,
            xs: 12,
          }}
        >
          <Stack direction='row' spacing={1} alignItems='center'>
            <IconButton disabled>
              <HiOutlineMagnifyingGlass />
            </IconButton>
            {dataEmpenhoList.clienteIdERP + ' - ' + dataEmpenhoList.clienteRazaoSocialFaturamento}
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <Stack direction='row' spacing={1}>
            <Typography fontWeight='bold'>Status:</Typography>
            {dataEmpenhoList.statusEmpenho}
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
          <InputControl control={control} label='CD' name='filial' disabled />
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
              disabled
              fullWidth
            />
            <IconButton
              size='small'
              onClick={() => setShowModalEmpenhoDocumentoAnexo(true)}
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
          <InputControl
            control={control}
            label="CNPJ de faturamento"
            name="contratoLicitacaoFaturamento"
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
              label='Processo'
              name='clienteCNPJFaturamento'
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
            mask='99/99/9999'
            replacement={{"9": /\d/}}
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
            onSelect={dataEmpenhoList.tipoPedidoId}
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
            name='emissor'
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
            disabled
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
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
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
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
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
    setShowModalEmpenhoDocumentoAnexo(false);
  }

  function handleCloseProcessoAnexo() {
    setShowModalProcessoAnexo(-1);
  }

  function handleCloseEmpenhoContratoItem() {
    setShowModalEmpenhoContratoItem(-1);
  }

  function populateForm(item) {
    if (!item) return;

    setValue("contratoLicitacaoId", item.contratoLicitacaoFormatado);
    setValue("estabelecimentoId", item.estabelecimentoId);
    setValue("propostaIdOrigem", item.empenhoDocumento);
    setValue("modalidadeLicitacaoDescricao", item.contratoLicitacaoFormatado);
    setValue("contratoLicitacaoData", item.empenhoData?.split("T")[0] ?? "");
    setValue("clienteIdERP", item.clienteIdFaturamento);
    setValue("contratoLicitacaoProcesso", item.empenhoCodigoId);
    setValue("contratoLicitacaoValidade", "");
    setValue("emissor", item.emissor);
    setValue(
      "contratoLicitacaoVigencia", "");
    setValue(
      "contratoLicitacaoDataEmissao",
      item.empenhoDataEmissao?.split("T")[0] ?? ""
    );
    setValue("contratoLicitacaoBancario", "");
    setValue("filial", item.filial);
    setValue("contratoLicitacaoDoctEfetivo", item.empenhoDocumento);
    setValue("clienteCNPJFaturamento", item.clienteCNPJFaturamento);
    setValue(
      "contratoLicitacaoDataLimite",
      item.empenhoDataLimiteEntrega?.split("T")[0] ?? ""
    );
    setValue(
      "contratoLicitacaoFaturamento",
      `CNPJ: ${dataEmpenhoList.clienteCNPJFaturamento}`
    );

    if (item.empenhoDataEmissao && item.empenhoDataLimiteEntrega) {
      try {
        const dias = calcularDiferencaDias(
          item.empenhoDataEmissao,
          item.empenhoDataLimiteEntrega
        );
        setValue("contratoLicitacaoPrazo", `${dias} dias`);
      } catch (error) {
        setValue("contratoLicitacaoPrazo", "");
      }
    } else {
      setValue("contratoLicitacaoPrazo", "Datas não informadas");
    }
  }

  function onAdicionarAnexo() {
    {/* Será implementado */ }
  }

  function onRemoverAnexo() {
    {/* Será implementado */ }
  }

  const calcularDiferencaDias = (dataInicio: string, dataFim: string): number => {
    const inicio = new Date(dataInicio);
    const fim = new Date(dataFim);

    // Calcula a diferença em milissegundos
    const diffMs = fim.getTime() - inicio.getTime();

    // Converte milissegundos para dias (1000 ms * 60 seg * 60 min * 24 horas)
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  };

  async function handleExportarSelecionarItens() {
    const params = {
      contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
      clienteId: dataEmpenhoList.clienteId,
      estabelecimentoId: dataEmpenhoList.estabelecimentoId,
      contratoLicitacaoSeq: dataEmpenhoList.contratoLicitacaoSeq,
      exportarComo: "Excel",
    }

    try {
      const response = await EmpenhosService.itensContratoVinculoExcel(params);

      downloadBlobFile(
        response,
        "itens-contrato.xlsx",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
    } catch (error) {
      console.error("Erro ao exportar:", error);
    }
  }

  return (
    <Stack
      direction='column'
      flexGrow={1}
      flexBasis={0}
      gap={"14px"}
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
                justifyContent={"center"}
                alignItems={"center"}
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
                  <Stack direction='row' alignItems={"center"} gap={2}>
                    Selecionar itens do Empenho:
                    <IconButton
                      onClick={() => { setShowModalEmpenhoContratoItem(0); console.log(dataEmpenhoList) }}
                      disabled={dataEmpenhoList?.statusEmpenho === "CANCELADO" || dataEmpenhoList?.statusEmpenho === "ENCERRADO"}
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
                    sx={{ height: "100%", paddingTop: "2px" }}
                    gap={2}
                  >
                    <Stack sx={{ height: "100%" }} justifyContent='center'>
                      <InputControl
                        control={control}
                        label='Total de itens'
                        name='MUDAR'
                        value={itemSaldoEmpenho}
                        disabled
                      />
                    </Stack>
                    <Stack justifyContent='center'>
                      <Stack
                        sx={{
                          height: "34px",
                          background: "var(--mui-palette-primary-main)",
                          borderRadius: "8px",
                          padding: "0 4px 0 10px",
                        }}
                        alignItems='center'
                        direction='row'
                      >
                        <Stack
                          sx={{
                            color: "#fff",
                            padding: "0 10px 0 0",
                            textWrap: "nowrap",
                          }}
                          flexWrap='nowrap'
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
                          {formatCurrency(totalEmpenhoItemQtdeValor)}
                        </Stack>
                      </Stack>
                    </Stack>
                    <Stack
                      justifyContent='center'
                      sx={{ display: activeFields ? "flex" : "none" }}
                    >
                      <Button
                        variant='contained'
                        color='secondary'
                        startIcon={<PiDownloadSimple />}
                        onClick={() => handleExportarSelecionarItens()}
                      >
                        Exportar
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>
            </Stack>
            <Stack sx={{ marginTop: 2 }}>
              <AgTable<any>
                columnDefs={getTableColumns()}
                rowData={items}
                totalCount={count}
                paginationType='infinite'
                onGetData={handleGetData}
                pageSize={pageSize}
                loading={loadingData}
                page={currentPage}
                autoFireFirstTime={false}
                gridOptions={{
                  rowSelection: "multiple",
                  suppressRowClickSelection: true,
                  getRowId: (p) => String(p.data.itemId),
                  onSelectionChanged: (params) => {
                    const selected = params.api.getSelectedRows();
                    setItensEmpenhoAprovar(selected)
                  },
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Box>

      <EmpenhoCNPJ
        open={showModalCNPJ}
        onClose={() => setShowModalCNPJ(false)}
        onSelect={() => populateForm(dataEmpenhoList)}
      />

      <VisualizarPedidos
        open={showModalVisualizarPedidos}
        onClose={() => setShowModalVisualizarPedidos(false)}
        item={dataEmpenhoList}
      />

      <EmpenhoHistorico
        open={showModalHistorico}
        onClose={() => setShowModalHistorico(false)}
        item={dataEmpenhoList}
      />

      {ProcessoAnexoModal}

      <EmpenhoDocumentoAnexoDetalhar
        open={showModalEmpenhoDocumentoAnexo}
        item={dataEmpenhoList}
        documentos={empenhoDocumentoAnexos}
        onClose={handleCloseEmpenhoDocumentoAnexo}
        onSave={(docs) => setEmpenhoDocumentoAnexos(docs)}
      />

      <EmpenhoContratoItem
        item={
          showModalEmpenhoContratoItem >= 0
            ? data[showModalEmpenhoContratoItem]
            : null
        }
        onClose={handleCloseEmpenhoContratoItem}
        dataEmpenhoList={dataEmpenhoList}
        onAddItems={(newItems) => {
          setItems((prev) => [...prev, ...newItems]);
        }}
      />

      <EmpenhoOcModal
        open={openModalOc}
        onClose={() => setOpenModalOc(false)}
        item={{
          ...selectedOcItem,
          contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
          empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
          estabelecimentoId: dataEmpenhoList.estabelecimentoId,
        }}
      />

      <EmpenhoDescricaoAprovadorModal
        open={openModalDescricaoAprovador}
        onClose={() => setOpenModalDescricaoAprovador(false)}
        item={selectedAprovadorItem}
      />

      <CancelEmpenhoDialog
        open={openDialogCancel}
        onClose={() => setOpenDialogCancel(false)}
        dataEmpenhoList={dataEmpenhoList}

      />

      <AprovadorEmpenho
        open={openAprovadorEmpenho}
        onClose={() => setOpenAprovadorEmpenho(false)}
        dataEmpenhoList={dataEmpenhoList}
        itensEmpenhoAprovar={itensEmpenhoAprovar}
        itemIndividual={itemSelecionarItensIndividual}
      />

      {openDialogConfirm && renderModalConfirm()}
    </Stack>
  );
}
