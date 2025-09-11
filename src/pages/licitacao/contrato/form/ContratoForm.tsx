import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import Stack from "@mui/material/Stack";

import Typography from "@mui/material/Typography";
import {
  AgColDef,
  AgTable,
  AsyncAutocompleteControl,
  AutocompleteControl,
  Button,
  Card,
  InputControl,
  useDialogConfirm,
  DialogConfirm,
  InputNumberControl,
  SubHeader,
  CheckboxControl,
  ICellRendererParams,
  useCellInputWithDebounce,
  Input,
  InputNumber,
  useCellSelectOnChange,
  Select,
  AsyncAutocompleteRef,
} from "gruposc-ui";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AttachFileIcon from "@mui/icons-material/AttachFile";

import { useNavigate, useParams } from "react-router";
import { RouterLink } from "@/components";
import { Grid2 as Grid, IconButton, InputLabel, Tooltip } from "@mui/material";
import { IoClose } from "react-icons/io5";

import { useQuery } from "@tanstack/react-query";
import ModalidadeService from "../services/ModalidadeService";
import { StatusLab } from "../constants/ContratoConstants";
import {
  ClienteApiList,
  ContratoFormData,
  ContratoItemFormData,
  ContratoSchema,
  SelectOptionTypeData,
} from "./ContratoForm.Schema";
import {
  CnpjFaturamentoFormApi,
  ContratoHistoricoApiList,
  ContratoLicitacaoDocumentoFormApi,
  ContratoTypesUtils,
  DescricaoAprRepDoContratoApiList,
  EnderecoFaturamentoFormApi,
} from "../types/ContratoTypes";
import { FaArrowRight, FaPlus } from "react-icons/fa";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { ContratoPesquisaItem } from "./modals/ContratoPesquisaItem";
import { Box } from "@mui/system";
import dayjs from "dayjs";
import { green, orange, red } from "@mui/material/colors";
import { ContratoHistorico } from "./modals/ContratoHistorico";
import { ContratoDocumentoUpload } from "./modals/ContratoDocumentoUpload";
import { ContratoEnderecoPesquisa } from "./modals/ContratoEnderecoPesquisa";
import ClienteService from "../services/ClienteService";
import SubStatusService from "../services/SubStatusService";
import FilialService from "../services/FilialService";
import ContratoService from "../services/ContratoService";
import FabricanteService from "../services/FabricanteService";
import { toast } from "react-toastify";
import ProdutoService from "../services/ProdutoService";
import { ProdutoApiList } from "../types/ProdutoTypes";
import { ClienteEnderecoPadraoApi } from "../types/ClienteTypes";
import { ItemPedidosApiList } from "../types/ItemPedidoTypes";
import ItemPedidoService from "../services/ItemPedidoService";

const USUARIO_AUTHENTICADO = "JOSE.NETO.EXT";

const STATUS_LAB = Object.values(StatusLab);

const ROW_HEIGHT = 42;
const HEADER_HEIGHT = 70;
const MAX_GRID_HEIGHT = 250;

function calcTotalGridHeight(
  qtdItens: number,
  maxHeight: number = MAX_GRID_HEIGHT
) {
  return Math.min(maxHeight, HEADER_HEIGHT + qtdItens * ROW_HEIGHT);
}

export default function ContratoForm() {
  const itemSearchRef = useRef<AsyncAutocompleteRef>(null);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  if (isEdit) {
    useDispatchRouteChangeEvent({ data: { title: "Dados do contrato" } });
  } else {
    useDispatchRouteChangeEvent({ data: { title: "Dados do contrato" } });
  }

  const { data: contratoData, isLoading: loadingContratoData } = useQuery({
    queryKey: ["contratoData", id],
    queryFn: () => ContratoService.getById(id!),
    enabled: isEdit,
  });

  console.log("contratoData", contratoData);

  const [openContratoPesquisaItem, setOpenContratoPesquisaItem] =
    useState(false);
  const [openContratoHistorico, setOpenContratoHistorico] = useState(false);
  const [openContratoDocumentoUpload, setOpenContratoDocumentoUpload] =
    useState(false);
  const [openContratoEnderecoPesquisa, setOpenContratoEnderecoPesquisa] =
    useState(false);
  const [cnpjFaturamentoList, setCnpjFaturamentoList] = useState<
    Partial<CnpjFaturamentoFormApi>[]
  >([]);
  const [cnpjFaturamentoVinculado, setCnpjFaturamentoVinculado] =
    useState<Partial<CnpjFaturamentoFormApi> | null>(null);
  const [enderecoFaturamentoList, setEnderecoFaturamentoList] = useState<
    Partial<EnderecoFaturamentoFormApi>[]
  >([]);
  const [enderecoFaturamentoModalList, setEnderecoFaturamentoModalList] = useState<
    Partial<EnderecoFaturamentoFormApi>[]
  >([]);
  const [documentosList, setDocumentosList] = useState<
    ContratoLicitacaoDocumentoFormApi[]
  >([]);
  const [historicoLista, setHistoricoLista] = useState<ContratoHistoricoApiList[]>([]);

  const { data: cdLista, isLoading: isLoadingCds } = useQuery<
    SelectOptionTypeData[]
  >({
    queryKey: ["cdLista"],
    queryFn: () =>
      FilialService.list().then((data) =>
        data.map((item) => ({
          label: `${item.id} - ${item.estabelecimentoRazaoSocial} | ${item.ufId}`,
          value: item.id,
          data: item,
        }))
      ),
  });

  const { data: fabricantesLista } = useQuery<SelectOptionTypeData[]>({
    queryKey: ["fabricantes"],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteId,
          data: item,
        }))
      ),
  });

  const { refetch: fetchHistorico } = useQuery({
    queryKey: ['contratoHistorico', id],
    queryFn: () => ContratoService.getHistorico(Number(id!)).then((data) => setHistoricoLista(data)),
  });

  const [errosNaGrid, setErrosNaGrid] = useState<
    {
      [key: string]: string;
    }[]
  >([]);

  const [
    listaGridDescricaoAprRepDoContrato,
    setListaGridDescricaoAprRepDoContrato,
  ] = useState<DescricaoAprRepDoContratoApiList[]>([
    {
      aprovador: "",
      dataHora: dayjs().format("DD/MM/YYYY HH:mm:ss"),
      descricao: "MOCK MOTIVO 1",
      status: "Reprovado",
    },
    {
      aprovador: "Fulano",
      dataHora: dayjs().format("DD/MM/YYYY HH:mm:ss"),
      descricao: "MOCK MOTIVO 2",
      status: "Aprovado",
    },
  ]);
  const [listaGridItens, setListaGridItens] = useState<ContratoItemFormData[]>(
    []
  );

  const { data: subStatusLista } = useQuery<SelectOptionTypeData[]>({
    queryKey: ["subStatusLista"],
    queryFn: () =>
      SubStatusService.list().then((data) =>
        data.map((item) => ({
          label: item.contratoSubStatusDescricao,
          value: item.contratoSubStatusId,
          data: item,
        }))
      ),
  });

  const { data: modalidades } = useQuery<SelectOptionTypeData[]>({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
          data: item,
        }))
      ),
  });

  const {
    control,
    watch,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContratoFormData>({
    resolver: zodResolver(ContratoSchema),
  });

  console.log("errors", errors);

  const {
    control: controlCnpj,
    watch: watchCnpj,
    reset: resetCnpj,
  } = useForm<{ cnpjFaturamento: ClienteApiList | null }>({});

  const {
    control: controlItem,
    watch: watchItem,
    reset: resetItem,
    getValues: getValuesItem,
  } = useForm<{ item: ItemPedidosApiList | null }>({});

  const dialog = useDialogConfirm<{ index: number }>();

  const contratoStatusDescricao = watch("contratoStatusDescricao");
  const propostaIdOrigem = watch("propostaIdOrigem");
  const clienteIdHeader: ClienteApiList | null = watch("clienteId");
  const estabelecimentoId = watch("estabelecimentoId");
  const cnpjFaturamento = watchCnpj("cnpjFaturamento");

  const { data: enderecoPadraoClienteHeader } =
    useQuery<ClienteEnderecoPadraoApi>({
      queryKey: ["enderecoPadraoClienteHeader", clienteIdHeader?.clienteId],
      queryFn: () =>
        ClienteService.getEnderecoPadraoCliente(
          clienteIdHeader?.clienteId
        ).then((response) => {
          console.log(response);

          return response;
        }),
      // FabricanteService.list().then((data) =>
      //   data.map((item) => ({
      //     label: item.fabricanteNome,
      //     value: item.fabricanteId,
      //     data: item,
      //   }))
      // ),
      // {},
      enabled: clienteIdHeader != null,
    });

  console.log("enderecoPadraoClienteHeader", enderecoPadraoClienteHeader);
  console.log("cnpjFaturamento", cnpjFaturamento);
  console.log("clienteIdHeader", clienteIdHeader);

  useEffect(() => {
    if (isEdit && !isLoadingCds) {
      loadContratoData();
    }
  }, [contratoData, isEdit, isLoadingCds]);

  useEffect(() => {
    if (clienteIdHeader != null) {
      if (
        cnpjFaturamentoList.find(
          (item) => item.clienteId === clienteIdHeader.clienteId
        ) == null
      ) {
        setCnpjFaturamentoList((prev) => [...prev, clienteIdHeader]);
      }
    }
  }, [clienteIdHeader]);

  const renderedDialogConfirmDelete = useMemo(() => {
    const description = "Você tem certeza de que deseja excluir o item?";
    return (
      <DialogConfirm
        open={dialog.open}
        title="Excluir"
        description={description}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={dialog.handleClose}
        onConfirm={handleOnConfirmDelete}
        maxWidth="xs"
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);

  const renderedModalContratoPesquisaItem = useMemo(() => {
    return (
      <ContratoPesquisaItem
        open={openContratoPesquisaItem}
        onClose={() => setOpenContratoPesquisaItem(false)}
        onSelectItem={handleSelectContratoPesquisaItem}
        fabricantes={fabricantesLista}
        clienteIdHeader={clienteIdHeader}
        estabelecimentoId={estabelecimentoId}
        enderecoPadraoClienteHeader={enderecoPadraoClienteHeader}
      />
    );
  }, [
    openContratoPesquisaItem,
    handleSelectContratoPesquisaItem,
    fabricantesLista,
  ]);

  const renderedModalContratoHistorico = useMemo(() => {
    return (
      <ContratoHistorico
        open={openContratoHistorico}
        onClose={() => setOpenContratoHistorico(false)}
        historico={historicoLista}
      />
    );
  }, [openContratoHistorico, historicoLista]);

  const renderedModalContratoDocumentoUpload = useMemo(() => {
    return (
      <ContratoDocumentoUpload
        open={openContratoDocumentoUpload}
        onClose={() => setOpenContratoDocumentoUpload(false)}
        documentosList={documentosList}
        onAddDocumento={handleAddDocumento}
        onDelete={handleDeleteDocumento}
      />
    );
  }, [
    openContratoDocumentoUpload,
    documentosList,
    clienteIdHeader,
    handleAddDocumento,
  ]);

  const renderedModalContratoEnderecoPesquisa = useMemo(() => {
    return (
      <ContratoEnderecoPesquisa
        open={openContratoEnderecoPesquisa}
        onClose={() => setOpenContratoEnderecoPesquisa(false)}
        enderecos={enderecoFaturamentoModalList}
        onSelectItem={handleAddOrUpdateEnderecos}
      />
    );
  }, [openContratoEnderecoPesquisa, enderecoFaturamentoModalList]);

  const renderActions = useMemo(() => {
    return (
      <>
        <Button variant="outlined" color="error">
          Cancelar (?)
        </Button>
        <Button variant="outlined" color="primary">
          Limpar (?)
        </Button>
        <Button
          variant="outlined"
          color="info"
          onClick={() => handleShowHistorico()}
        >
          Mostrar Histórico
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit(onSubmit)}
        >
          Salvar
        </Button>
      </>
    );
  }, []);

  async function loadContratoData() {
    if (contratoData != null) {
      const data = await ContratoTypesUtils.loadDataForm(contratoData);

      const { formData, cnpjFaturamento } = data;

      const cd = cdLista.find(
        (item) =>
          String(item.value) === String(formData.estabelecimentoId.value)
      );
      formData.estabelecimentoId = {
        ...formData.estabelecimentoId,
        data: cd.data,
        label: cd.label,
      };

      if (formData != null) {
        reset(formData);
      }

      if (Array.isArray(cnpjFaturamento) && cnpjFaturamento.length > 0) {
        setCnpjFaturamentoList(cnpjFaturamento);
      }
    }
  }

  function handleDeleteDocumento(index: number) {
    setDocumentosList((prev) => prev.filter((_, i) => i !== index));
  }

  function handleAddDocumento(doc: ContratoLicitacaoDocumentoFormApi) {
    setDocumentosList([
      ...documentosList,
      {
        ...doc,
        // clienteId: clienteIdHeader.clienteId, // setar ao salvar
        // estabelecimentoId: '', // setar ao salvar
        usuarioId: USUARIO_AUTHENTICADO,
      },
    ]);
  }

  function handleVincularEndereco(row: Partial<CnpjFaturamentoFormApi>) {
    if (row.clienteId != null) {
      ClienteService.listEnderecos(row.clienteId).then((data) => {
        setCnpjFaturamentoVinculado(row);

        const newEnderecos = data.map((item) => ({
          bairro: item.clienteEnderecoBairro,
          cep: item.clienteEnderecoCEP,
          cidade: item.clienteEnderecoCidade,
          endereco: item.clienteEndereco,
          pais: item.paisNome,
          uf: item.ufId,
          tipo: item.tipoEnderecoId,
          representante: item.representanteNome,
          enderecoSeq: item.clienteEnderecoSeq
        }));

        setEnderecoFaturamentoList(newEnderecos);
        setEnderecoFaturamentoModalList(newEnderecos);

        return data;
      });
    }
  }

  function handleRemoveSingleEndereco(row: Partial<EnderecoFaturamentoFormApi>) {
    if (row.enderecoSeq != null) {
      setEnderecoFaturamentoList([
        ...enderecoFaturamentoList.filter(
          (item) => String(item.enderecoSeq) !== String(row.enderecoSeq)
        ),
      ]);
    }
  }

  function handleRemoveAllEndereco() {
    setEnderecoFaturamentoList([]);
  }

  function handleAddOrUpdateEnderecos(newItems: Partial<EnderecoFaturamentoFormApi>[]) {
    setEnderecoFaturamentoList((prev) => {
      const updated = [...prev];
      newItems.forEach((item) => {
        const idx = updated.findIndex(
          (e) => e.enderecoSeq === item.enderecoSeq
        );
        if (idx >= 0) {
          updated[idx] = { ...updated[idx], ...item };
        } else {
          updated.push(item);
        }
      });
      return updated;
    });
  }

  function handleRemoveCNPJFaturamento(row: Partial<CnpjFaturamentoFormApi>) {
    if (row.clienteId != null) {
      if (row.clienteId === clienteIdHeader.clienteId) {
        toast.error(
          "CNPJ de faturamento não pode ser removido, pois é o principal do contrato!"
        );

        return;
      }

      setCnpjFaturamentoList([
        ...cnpjFaturamentoList.filter(
          (item) => String(item.clienteId) !== String(row.clienteId)
        ),
      ]);
    }
  }

  function handleRemoveAllCNPJFaturamento() {
    setCnpjFaturamentoList((prev) =>
      prev.filter((item) => item.clienteId === clienteIdHeader.clienteId)
    );
  }

  const columnsCnpjFaturamentoList: AgColDef<
    Partial<CnpjFaturamentoFormApi>,
    any
  >[] = [
      { field: "clienteCNPJ", headerName: "CNPJ", maxWidth: 160, minWidth: 160 },
      { field: "clienteRazaoSocial", headerName: "Razão Social" },
      {
        field: "clienteId",
        headerName: "Ações",
        maxWidth: 120,
        minWidth: 120,
        cellRenderer: (params: ICellRendererParams) => (
          <Stack direction="row" gap="4px">
            <Tooltip title="Remover">
              <IconButton
                color="error"
                onClick={() => handleRemoveCNPJFaturamento(params.data)}
              >
                <IoClose size={24} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Vincular Endereços">
              <IconButton
                color="primary"
                onClick={() => handleVincularEndereco(params.data)}
              >
                <FaArrowRight size={20} />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ];

  const columnsEnderecosFaturamentoList: AgColDef<
    Partial<EnderecoFaturamentoFormApi>,
    any
  >[] = [
      { field: "tipo", headerName: "Tipo" },
      { field: "endereco", headerName: "Endereço" },
      {
        field: "tipo",
        headerName: "Ações",
        maxWidth: 80,
        minWidth: 80,
        cellRenderer: (params: ICellRendererParams) => (
          <Stack direction="row">
            <Tooltip title="Remover">
              <IconButton color="error" onClick={() => handleRemoveSingleEndereco(params.data)}>
                <IoClose size={24} />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ];

  function processLineBeforeUpdating(
    row: ContratoItemFormData,
    index: number
  ): ContratoItemFormData {
    return row;
  }

  const columnsAprRepDoContrato: AgColDef<DescricaoAprRepDoContratoApiList>[] =
    [
      { field: "aprovador", headerName: "Aprovador", minWidth: 200 },
      { field: "descricao", headerName: "Descrição / Motivo" },
      { field: "status", headerName: "Status", minWidth: 200 },
      { field: "dataHora", headerName: "Data / Hora", width: 200 },
    ];

  const columnsContratoItemList: AgColDef<ContratoItemFormData>[] = [
    {
      field: "itemId",
      headerName: "Seq",
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const inputProps = useCellInputWithDebounce<ContratoItemFormData>(
          "string",
          params,
          setListaGridItens
        );
        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);

        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Input error={hasError} {...inputProps} />
          </Box>
        );
      },
    },
    { field: "itemId", headerName: "Código" },
    {
      field: "itemDescricao",
      headerName: "Produto",
      minWidth: 200,
    },
    { field: "fabricanteId", headerName: "Fabricante", minWidth: 200 }, // trocar para fabricanteNome
    {
      field: "quantidade",
      headerName: "Qtd",
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              max={9999999}
              decimalScale={0}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    {
      field: "valorNegociado",
      headerName: "Valor Negociado",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              maxLength={18}
              decimalScale={2}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    {
      field: "precoFabrica",
      headerName: "Preço Fábrica",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              maxLength={18}
              decimalScale={2}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    {
      field: "itemValorDesconto",
      headerName: "Desconto %",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              max={100}
              suffix="%"
              decimalScale={2}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    {
      field: "itemValorDescontoCAP",
      headerName: "Desconto CAP %",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              max={100}
              suffix="%"
              decimalScale={2}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    {
      field: "precoCompra",
      headerName: "Preço Compra",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const { value, ...inputProps } =
          useCellInputWithDebounce<ContratoItemFormData>(
            "number",
            params,
            setListaGridItens,
            processLineBeforeUpdating
          );

        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <InputNumber
              error={hasError}
              min={0}
              maxLength={18}
              decimalScale={2}
              value={value as number}
              {...inputProps}
            />
          </Box>
        );
      },
    },
    { field: "itemId", headerName: "Faturados" }, // ajustar pela api
    { field: "itemId", headerName: "Saldo" }, // ajustar pela api
    {
      field: "tipoProdutoId",
      headerName: "Tipo Produto",
      wrapHeaderText: true,
      cellRenderer: ({ value }: ICellRendererParams) =>
        String(value) === "1" ? "Refrigerado" : "Não Refrigerado",
    },
    {
      field: "itemControlado",
      headerName: "Controlado",
      cellRenderer: ({ value }: ICellRendererParams) => (value ? "Sim" : "Não"),
    },
    {
      field: "licitLab",
      headerName: "Licit. Lab",
      wrapHeaderText: true,
      cellRenderer: (params: ICellRendererParams) => {
        const {
          node: { rowIndex },
          colDef: { field },
        } = params;
        const inputProps = useCellInputWithDebounce<ContratoItemFormData>(
          "string",
          params,
          setListaGridItens
        );
        const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);

        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Input error={hasError} {...inputProps} />
          </Box>
        );
      },
    },
    {
      field: "statusLab",
      headerName: "Status Lab",
      wrapHeaderText: true,
      cellRenderer: ({ data: row, node: { rowIndex } }) => {
        const inputProps = useCellSelectOnChange<ContratoItemFormData>(
          row!,
          "statusLab",
          rowIndex,
          setListaGridItens
        );
        const hasError = Boolean(errosNaGrid[rowIndex]?.["meEpp"]);
        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
          >
            <Select
              options={STATUS_LAB}
              error={hasError}
              {...inputProps}
              fullWidth
            />
          </Box>
        );
      },
    },
    {
      field: "itemId",
      headerName: "",
      maxWidth: 80,
      minWidth: 80,
      cellRenderer: () => (
        <Stack direction="row">
          <Tooltip title="Remover">
            <IconButton color="error" onClick={() => { }}>
              <IoClose size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  function handleOnConfirmDelete() {
    dialog.handleClose();
  }

  function handleShowHistorico() {
    if (id) {
      fetchHistorico().then(() => {
        setOpenContratoHistorico(true);
      });
    } else {
      setOpenContratoHistorico(true);
      setHistoricoLista([]);
    }
  }

  function onSubmit(data: ContratoFormData) {
    console.log(
      ContratoTypesUtils.toSaveApi(
        data,
        cnpjFaturamentoList,
        enderecoFaturamentoList,
        documentosList
      )
    );
  }

  function fetchClientes(
    query: string,
    page: number
  ): Promise<ClienteApiList[]> {
    if (query?.length >= 3) {
      return ClienteService.list({
        filter: query,
        pageNumber: page,
        pageSize: 50,
      }).then((response) => response.data ?? []);
    }

    return Promise.resolve([]);
  }

  function fetchItens(query: string): Promise<ProdutoApiList[]> {
    if (query?.length >= 3) {
      return ItemPedidoService.getItemFiltro({
        filtro: query,
      }).then((response) => response ?? []);
    }

    return Promise.resolve([]);
  }

  function handleOpenPesquisaItem() {
    if (estabelecimentoId == null) {
      toast.error("Selecione um CD");
      return;
    }

    setOpenContratoPesquisaItem(true);
  }

  function handleSelectContratoPesquisaItem(item: ItemPedidosApiList) {
    console.log("handleSelectContratoPesquisaItem", item);
    if (item != null) {
      setListaGridItens((prev) => [
        ...prev,
        {
          itemId: item.itemId,
          unidadeMedidaId: item.unidadeMedidaSigla,
          itemDescricao: item.itemDescricao,
          itemInfComplementar: item.itemInfComplementar,
          itemPesoBruto: item.itemPesoBruto,
          itemPesoLiquido: item.itemPesoLiquido,
          familiaComercialId: item.familiaComercialId,
          familiaMaterialId: item.familiaMaterialId,
          grupoEstoqueId: item.grupoEstoqueId,
          fabricanteId: item.fabricanteId,
          quantidade: 0,
          valorNegociado: 0,
          classificacaoFiscalId: item.classificacaoFiscalId,
          itemRefrigerado: item.itemRefrigerado,
          itemControlado: item.itemControlado,
          tipoProdutoId: item.tipoProdutoId,
          dataImplant: item.dataImplant,
          itemCodEMS: item.itemCodEMS,
          precoFabrica: item.precoFabrica,
          itemValorDesconto: 0,
          itemValorDescontoCAP: 0,
          precoCompra: 0,
          itemCodigoOrigem: item.itemCodigoOrigem,
          itemCodTributacaoICMS: item.itemCodTributacaoICMS,
          itemAliquotaIPI: item.itemAliquotaIPI,
          itemCodRefer: item.itemCodRefer,
          itemObsoleto: item.itemObsoleto,
          // itemConv118: item.conv,  // ver esse campo
          itemIsentoIcms: item.isentoFrete, // confirmar
          // itemCategoria: item.cate, // ver esse campo
          codigoSap: item.codSAPFornec,
          // codidentific: item.i, //ver esse campo
          // itemForma: item.forma, // ver esse campo
          // itemConcentracao: item.concen, //ver esse campo
          // itemQtdEmbalagem: item.e,// ver campo
          // itemTipoCarga: item.compra, //ver
          licitLab: "",
          statusLab: null,
        },
      ]);

      resetItem({ item: undefined });

      itemSearchRef.current?.cleanInput();
    } else {
      //
    }
  }

  const itemadd = watchItem("item");
  console.log("itemadd", itemadd);

  function handleAddPesquisaItem() {
    const item = getValuesItem("item");
    console.log("handleAddPesquisaItem", item);

    console.log("handleSelectContratoPesquisaItem", item);
    if (item != null) {
      setListaGridItens((prev) => [
        ...prev,
        {
          itemId: item.itemId,
          unidadeMedidaId: item.unidadeMedidaSigla,
          itemDescricao: item.itemDescricao,
          itemInfComplementar: item.itemInfComplementar,
          itemPesoBruto: item.itemPesoBruto,
          itemPesoLiquido: item.itemPesoLiquido,
          familiaComercialId: item.familiaComercialId,
          familiaMaterialId: item.familiaMaterialId,
          grupoEstoqueId: item.grupoEstoqueId,
          fabricanteId: item.fabricanteId,
          quantidade: 0,
          valorNegociado: 0,
          classificacaoFiscalId: item.classificacaoFiscalId,
          itemRefrigerado: item.itemRefrigerado,
          itemControlado: item.itemControlado,
          tipoProdutoId: item.tipoProdutoId,
          dataImplant: item.dataImplant,
          itemCodEMS: item.itemCodEMS,
          precoFabrica: item.precoFabrica,
          itemValorDesconto: 0,
          itemValorDescontoCAP: 0,
          precoCompra: 0,
          itemCodigoOrigem: item.itemCodigoOrigem,
          itemCodTributacaoICMS: item.itemCodTributacaoICMS,
          itemAliquotaIPI: item.itemAliquotaIPI,
          itemCodRefer: item.itemCodRefer,
          itemObsoleto: item.itemObsoleto,
          // itemConv118: item.conv,  // ver esse campo
          itemIsentoIcms: item.isentoFrete, // confirmar
          // itemCategoria: item.cate, // ver esse campo
          codigoSap: item.codSAPFornec,
          // codidentific: item.i, //ver esse campo
          // itemForma: item.forma, // ver esse campo
          // itemConcentracao: item.concen, //ver esse campo
          // itemQtdEmbalagem: item.e,// ver campo
          // itemTipoCarga: item.compra, //ver
          licitLab: "",
          statusLab: null,
        },
      ]);

      resetItem({ item: undefined });

      itemSearchRef.current?.cleanInput();
    } else {
      //
    }
  }

  function renderItemOption(props, option: ProdutoApiList) {
    return (
      <li {...props} key={`${option.itemId}-${option.fabricanteNome}`}>
        <Stack direction="column" flexGrow={1}>
          <Typography
            sx={{ fontSize: 12, fontWeight: 600 }}
            color="var(--mui-palette-primary-main)"
          >
            {option.itemDescricao}
          </Typography>
          <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Typography
                sx={{ fontSize: 11 }}
                color="var(--mui-palette-neutral-800)"
              >
                <strong>Fabricante:</strong> {option.fabricanteNome}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </li>
    );
  }
  function renderClientOption(props, option: ClienteApiList) {
    return (
      <li {...props} key={`${option.clienteId}-${option.ufId}`}>
        <Stack direction="column" flexGrow={1}>
          <Typography
            sx={{ fontSize: 12, fontWeight: 600 }}
            color="var(--mui-palette-primary-main)"
          >
            {option.clienteRazaoSocial}
          </Typography>
          <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                xs: 12,
              }}
            >
              <Typography
                sx={{ fontSize: 11 }}
                color="var(--mui-palette-neutral-800)"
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
                color="var(--mui-palette-neutral-800)"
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
                color="var(--mui-palette-neutral-800)"
              >
                <strong>TIPO DE CRÉDITO:</strong>{" "}
                {option.clienteTipoCredito ?? ""}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </li>
    );
  }

  function renderDadosContrato() {
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 18 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>Dados do contrato</strong>
          </Typography>
        </Stack>
        <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 12,
            }}
          >
            <AutocompleteControl
              control={control}
              label="CD"
              name="estabelecimentoId"
              options={cdLista}
              getOptionLabel={(op) =>
                op?.label != null ? String(op.label) : ""
              }
            />
            <Stack direction="row" alignItems="center" spacing={1}>
              <InputControl
                control={control}
                label="Contrato/Licitação"
                name="contratoLicitacaoId"
              />
              <IconButton
                size="small"
                onClick={() => setOpenContratoDocumentoUpload(true)}
              >
                <AttachFileIcon />
              </IconButton>
            </Stack>

            <AsyncAutocompleteControl<ClienteApiList>
              control={control}
              name="clienteId"
              label="CNPJ"
              fetchOptions={fetchClientes}
              getOptionLabel={(opt) => `${opt.clienteCNPJ}`}
              getOptionKey={(opt) => opt.ufId}
              paginated
              renderOption={renderClientOption}
              helperText={
                clienteIdHeader != null
                  ? `${clienteIdHeader.clienteIdERP} - ${clienteIdHeader.clienteRazaoSocial}`
                  : null
              }
            />

            <AutocompleteControl
              control={control}
              label="Modalidade"
              name="modalidadeLicitacaoId"
              options={modalidades}
              getOptionLabel={(op) =>
                op?.label != null ? String(op.label) : ""
              }
            />

            <InputControl
              control={control}
              label="Processo"
              name="contratoLicitacaoProcesso"
            />
          </Grid>

          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 12,
            }}
          >
            <Stack
              height="74px"
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Stack direction="row" gap="8px">
                <InputLabel>Representante:</InputLabel>
                <Typography sx={{ fontSize: 14 }}>
                  {clienteIdHeader?.representanteNome}
                </Typography>
              </Stack>
            </Stack>

            <InputControl
              control={control}
              label="Link da Pasta"
              name="pathArquivos"
            />
            <Stack
              height="74px"
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <CheckboxControl
                control={control}
                name="acaoJudicial"
                label="Ação Judicial"
              />
              <Stack direction="row" gap="8px">
                <InputLabel>Status:</InputLabel>
                <Typography sx={{ fontSize: 14 }}>
                  {contratoStatusDescricao}
                </Typography>
              </Stack>
            </Stack>

            <AutocompleteControl
              control={control}
              label="Sub Status"
              name="contratoSubStatusId"
              options={subStatusLista}
              getOptionLabel={(op) =>
                op?.label != null ? String(op.label) : ""
              }
            />

            <InputControl
              control={control}
              label="Data do contrato"
              name="contratoLicitacaoDataEmissao"
              type="date"
            />
          </Grid>
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 12,
            }}
          >
            <Stack direction="row" gap="14px">
              <InputControl
                control={control}
                label="Vigência"
                name="contratoLicitacaoVigencia"
                type="date"
              />
              <InputNumberControl
                control={control}
                label="Prazo de entrega"
                name="contratoLicitacaoPrazo"
                decimalScale={0}
              />
            </Stack>

            <InputControl
              control={control}
              label="Dados bancários"
              name="contratoLicitacaoBancario"
            />
            <InputControl
              control={control}
              label="Doc. efetivo entrega"
              name="contratoLicitacaoDoctEfetivo"
            />
            {/* <InputControl
              control={control}
              label="Proposta Origem"
              name="propostaIdOrigem"
              disabled
            /> */}

            <Stack
              height="74px"
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Stack direction="row" gap="8px">
                <InputLabel>Proposta Origem:</InputLabel>
                <Typography sx={{ fontSize: 14 }}>
                  {propostaIdOrigem}
                </Typography>
              </Stack>
            </Stack>

            <Stack
              height="74px"
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <CheckboxControl
                control={control}
                name="ataRecebida"
                label="Ata Recebida"
              />
              <CheckboxControl control={control} name="multa" label="Multa" />
            </Stack>
          </Grid>
        </Grid>
      </Card>
    );
  }

  function handleAddCNPJ() {
    if (cnpjFaturamento != null) {
      console.log("cnpjFaturamento", cnpjFaturamento);

      setCnpjFaturamentoList([
        ...cnpjFaturamentoList,
        {
          clienteCNPJ: cnpjFaturamento.clienteCNPJ,
          clienteId: Number(cnpjFaturamento.clienteId),
          clienteIdERP: cnpjFaturamento.clienteIdERP,
          clienteRazaoSocial: cnpjFaturamento.clienteRazaoSocial,
          representanteNome: cnpjFaturamento.representanteNome,
        },
      ]);

      resetCnpj({
        cnpjFaturamento: null,
      });
    } else {
      toast.error("Selecione um CNPJ");
    }
  }

  function renderCNPJsFaturamento() {
    const height = calcTotalGridHeight(cnpjFaturamentoList.length);
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>CNPJ's de faturamento</strong>
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1}>
          <AsyncAutocompleteControl<ClienteApiList>
            key={cnpjFaturamentoList.length}
            control={controlCnpj}
            name="cnpjFaturamento"
            label="CNPJ"
            fetchOptions={fetchClientes}
            getOptionLabel={(opt) => `${opt.clienteCNPJ}`}
            getOptionKey={(opt) => opt.ufId}
            paginated
            renderOption={renderClientOption}
          />
          <Tooltip title="Adicionar CNPJ">
            <IconButton color="primary" onClick={handleAddCNPJ}>
              <FaPlus size={22} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Remover todos">
            <IconButton color="error" onClick={handleRemoveAllCNPJFaturamento}>
              <IoClose size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
        <Stack flexGrow={1}>
          <AgTable<Partial<CnpjFaturamentoFormApi>>
            columnDefs={columnsCnpjFaturamentoList}
            rowData={cnpjFaturamentoList}
            paginationType="infinite"
            height={height}
            minHeight={height}
            rowHeight={ROW_HEIGHT}
            getRowStyle={(params) => {
              if (
                String(params?.data?.clienteId) ===
                String(clienteIdHeader?.clienteId)
              ) {
                return { color: orange[500] };
              } else if (params?.data?.vinculado) {
                return { color: red[500] };
              }

              return { color: green[600] };
            }}
          />
        </Stack>
        <Stack
          sx={{ marginTop: 1 }}
          direction="row"
          justifyContent="space-between"
        >
          <Stack direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                borderRadius: "50%",
                width: 15,
                height: 15,
                background: green[600],
              }}
            />
            <Typography
              sx={{ fontSize: 14 }}
              color="var(--mui-palette-primary-main)"
            >
              Liberado(s)
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                borderRadius: "50%",
                width: 15,
                height: 15,
                background: red[500],
              }}
            />
            <Typography
              sx={{ fontSize: 14 }}
              color="var(--mui-palette-primary-main)"
            >
              Principal do contrato
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                borderRadius: "50%",
                width: 15,
                height: 15,
                background: orange[500],
              }}
            />
            <Typography
              sx={{ fontSize: 14 }}
              color="var(--mui-palette-primary-main)"
            >
              Vinculado a empenho(s)
            </Typography>
          </Stack>
        </Stack>
      </Card>
    );
  }

  function renderEnderecosFaturamento() {
    const height = calcTotalGridHeight(enderecoFaturamentoList.length);
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>Endereços de faturamento</strong>
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Stack direction="row" gap="8px" style={{ flexGrow: 1 }}>
            <Stack style={{ flexGrow: 1 }} gap="8px" direction="row">
              <InputLabel>Endereços:</InputLabel>
              {cnpjFaturamentoVinculado != null && (
                <Typography
                  sx={{ fontSize: 14 }}
                >{`CNPJ: ${cnpjFaturamentoVinculado?.clienteCNPJ} | Razão Social: ${cnpjFaturamentoVinculado?.clienteRazaoSocial}`}</Typography>
              )}
            </Stack>
          </Stack>
          <Tooltip title="Visualizar">
            <IconButton
              color="primary"
              onClick={() => setOpenContratoEnderecoPesquisa(true)}
            >
              <HiOutlineMagnifyingGlass />
            </IconButton>
          </Tooltip>
          <Tooltip title="Remover todos">
            <IconButton color="error" onClick={handleRemoveAllEndereco}>
              <IoClose size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
        <Stack flexGrow={1}>
          <AgTable<Partial<EnderecoFaturamentoFormApi>>
            columnDefs={columnsEnderecosFaturamentoList}
            rowData={enderecoFaturamentoList}
            paginationType="infinite"
            height={height}
            minHeight={height}
            rowHeight={ROW_HEIGHT}
            getRowStyle={(params) => {
              if (params.data.status === "lib") {
                return { color: green[600] };
              }
              if (params.data.status === "vincEmp") {
                return { color: red[500] };
              }

              return null;
            }}
          />
        </Stack>
        <Stack
          sx={{ marginTop: 1 }}
          direction="row"
          justifyContent="space-between"
        >
          <Stack direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                borderRadius: "50%",
                width: 15,
                height: 15,
                background: green[600],
              }}
            />
            <Typography
              sx={{ fontSize: 14 }}
              color="var(--mui-palette-primary-main)"
            >
              Liberado(s)
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Box
              sx={{
                borderRadius: "50%",
                width: 15,
                height: 15,
                background: red[500],
              }}
            />
            <Typography
              sx={{ fontSize: 14 }}
              color="var(--mui-palette-primary-main)"
            >
              Vinculado a empenho(s)
            </Typography>
          </Stack>
          <Stack />
        </Stack>
      </Card>
    );
  }

  function renderPesquisaDeItem() {
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>Pesquisa de itens</strong>
          </Typography>
        </Stack>
        <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
          <Grid
            size={{
              lg: 4,
              md: 4,
              xs: 12,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <AsyncAutocompleteControl<ProdutoApiList>
                control={controlItem}
                name="item"
                label="Item"
                fetchOptions={fetchItens}
                getOptionLabel={(opt) => `${opt.itemDescricao}`}
                getOptionKey={(opt) => opt.itemId}
                paginated
                renderOption={renderItemOption}
                ref={itemSearchRef}
              />
              <Tooltip title="Adicionar">
                <IconButton color="primary" onClick={handleAddPesquisaItem}>
                  <FaPlus size={22} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Pesquisar">
                <IconButton color="primary" onClick={handleOpenPesquisaItem}>
                  <HiOutlineMagnifyingGlass />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            size={{
              lg: 8,
              md: 8,
              xs: 12,
            }}
          >
            <InputControl
              control={control}
              label="Validade exigida"
              name="contratoLicitacaoValidade"
              multiline
              minRows={3}
            />
          </Grid>
        </Grid>
      </Card>
    );
  }

  function renderGridDeItem() {
    const height = calcTotalGridHeight(listaGridItens.length, 500);
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>Itens</strong>
          </Typography>
        </Stack>
        <Stack style={{ flexGrow: 1 }}>
          <AgTable<ContratoItemFormData>
            columnDefs={columnsContratoItemList}
            rowData={listaGridItens}
            paginationType="infinite"
            height={height}
            minHeight={height}
            rowHeight={ROW_HEIGHT}
          />
        </Stack>
      </Card>
    );
  }

  function renderGridAprRepDoContrato() {
    const height = calcTotalGridHeight(
      listaGridDescricaoAprRepDoContrato.length,
      500
    );
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>
              Descrições referente a aprovação/reprovação do contrato
            </strong>
          </Typography>
        </Stack>
        <Stack style={{ flexGrow: 1 }}>
          <AgTable<DescricaoAprRepDoContratoApiList>
            columnDefs={columnsAprRepDoContrato}
            rowData={listaGridDescricaoAprRepDoContrato}
            paginationType="infinite"
            height={height}
            minHeight={height}
            rowHeight={ROW_HEIGHT}
          />
        </Stack>
      </Card>
    );
  }

  function renderObservacoes() {
    return (
      <Card>
        <Stack>
          <Typography
            sx={{ fontSize: 16 }}
            color="var(--mui-palette-primary-main)"
          >
            <strong>Observações</strong>
          </Typography>
        </Stack>
        <Stack style={{ flexGrow: 1 }}>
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
                label="Quantidade Total"
                name="acaoJudicial"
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
                label="Valor Total"
                name="acaoJudicial"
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
                label="Observações"
                name="contratoLicitacaoObservacoes"
                multiline
                minRows={3}
              />
            </Grid>
          </Grid>
        </Stack>
      </Card>
    );
  }

  return (
    <Stack direction="column" flexGrow={1} gap={"14px"}>
      <SubHeader
        actions={renderActions}
        goToBackLabel="Voltar"
        goToBackHref="/contrato"
        routerLink={RouterLink}
      />

      <Grid
        size={{
          lg: 9,
          md: 9,
          xs: 12,
        }}
        container
        spacing="14px"
      >
        {renderDadosContrato()}

        <Stack direction="row" gap="16px" style={{ flexGrow: 1 }}>
          {renderCNPJsFaturamento()}
          {renderEnderecosFaturamento()}
        </Stack>

        {renderPesquisaDeItem()}
        {renderGridDeItem()}
        {renderGridAprRepDoContrato()}
        {renderObservacoes()}
      </Grid>
      {renderedModalContratoHistorico}
      {renderedModalContratoEnderecoPesquisa}
      {renderedModalContratoPesquisaItem}
      {renderedModalContratoDocumentoUpload}
      {renderedDialogConfirmDelete}
    </Stack>
  );
}
