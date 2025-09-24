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
  Input,
  InputControl,
  Select,
  SelectOptionType,
  SubHeader,
  formatCurrency,
  useDialogConfirm,
  DialogConfirm,
  InputNumberControl,
  InputNumber,
  useCellInputWithDebounce,
  ICellRendererParams,
  InputDateControl,
  InputDateTimeControl,
  InputDate,
  Modal,
} from "gruposc-ui";
import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router";
import { RouterLink } from "@/components";
import { Checkbox, Grid2 as Grid, IconButton } from "@mui/material";
import { RiAddFill } from "react-icons/ri";
import { Box } from "@mui/system";
import { MdCheck, MdDelete } from "react-icons/md";

import {
  ChecklistFormData,
  ChecklistItemFormData,
  ChecklistProductItemData,
  ChecklistSchema,
  getListChecklistGridItemSchema,
} from "./ChecklistForm.Schema";
import { ClienteApiList } from "../types/ClienteTypes";
import { useQuery } from "@tanstack/react-query";
import ClienteService from "../services/ClienteService";
import ModalidadeService from "../services/ModalidadeService";
import ResponsavelProcessoService from "../services/ResponsavelProcessoService";
import {
  AutorizadoGrid,
  ChecklistStatus,
  DescontoCap,
  MeEPP,
  NivelImportancia,
  PortalPago,
  Regime,
} from "../constants/ChecklistConstants";
import FormaEnvioService from "../services/FormaEnvioService";
import { ChecklistNewItemForm } from "./ChecklistNewItemForm";
import { ProdutoApiList } from "../types/ProdutoTypes";
import ProdutoService from "../services/ProdutoService";
import { toast } from "react-toastify";
import { useCellCheckboxOnChange } from "./useCellCheckboxOnChange";
import { ChecklistTypesUtils } from "../types/ChecklistTypes";
import ChecklistService from "../services/ChecklistService";
import { useCellSelectOnChange } from "./useCellSelectOnChange";
import EstabelecimentosService from "../services/EstabelecimentosService";
import AliquotaService from "../services/AliquotaService";

const OPTIONS_PORTAL_PAGO = Object.values(PortalPago);
const OPTIONS_DESCONTO_CAP = Object.values(DescontoCap);
const OPTIONS_STATUS = Object.values(ChecklistStatus);
const OPTIONS_NIVEL_IMPORTANCIA = Object.values(NivelImportancia);
const OPTIONS_ME_EPP = Object.values(MeEPP);
const OPTIONS_AUTORIZADO_GRID = Object.values(AutorizadoGrid);

interface ErrorModalProps {
  open: boolean;
  onClose: () => void;
  errors: string[];
}

function ErrorModal({ open, onClose, errors }: ErrorModalProps) {
  return (
    <Modal
      maxWidth="sm"
      fullWidth
      title="Erros de Validação"
      open={open}
      onClose={onClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Button variant="contained" onClick={onClose}>
            Fechar
          </Button>
        </Stack>
      }
    >
      <Stack spacing={2}>
        <Typography>
          Por favor, corrija os seguintes erros antes de salvar:
        </Typography>
        <Box
          sx={{
            maxHeight: 300,
            overflow: 'auto',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            p: 2
          }}
        >
          <Stack spacing={1}>
            {errors.map((error, index) => (
              <Typography
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  color: 'error.main'
                }}
              >
                • {error}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Stack>
    </Modal>
  );
}

export default function ChecklistForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const [initialStatus, setInitialStatus] = useState<string | null>(null);
  const [openFormItem, setOpenFormItem] = useState(false);
  const [productItems, setProductItems] = useState<ChecklistItemFormData[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [errosNaGrid, setErrosNaGrid] = useState<
    {
      [key: string]: string;
    }[]
  >([]);
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  if (isEdit) {
    useDispatchRouteChangeEvent({
      data: { title: "Cadastro de Check List Licitatório" },
    });
  } else {
    useDispatchRouteChangeEvent({
      data: { title: "Cadastro de Check List Licitatório" },
    });
  }

  const { data: checklistData, isLoading: loadingChecklist, refetch: refetchChecklistData } = useQuery({
    queryKey: ["checklist", id],
    queryFn: () => ChecklistService.getChecklist(id!),
    enabled: isEdit,
  });

  const { data: formasEnvio, isLoading: loadingFormasEnvio } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ["formasEnvio"],
    queryFn: () =>
      FormaEnvioService.list().then((data) =>
        data.map((item) => ({
          label: item.descricao,
          value: item.id,
        }))
      ),
  });

  const { data: estabelecimentos, isLoading: loadingEstabelecimento } =
    useQuery<SelectOptionType[]>({
      queryKey: ["estabelecimentos"],
      queryFn: () =>
        EstabelecimentosService.list().then((res) =>
          res.data.map((item) => ({
            label: item.descricao,
            value: item.estabelecimentoId,
          }))
        ),
    });

  const { data: modalidades, isLoading: loadingModalidades } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: responsaveis, isLoading: loadingResponsaveis } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ["responsaveis"],
    queryFn: () =>
      ResponsavelProcessoService.list().then((data) =>
        data.map((item) => ({
          label: item.nome,
          value: item.nome,
        }))
      ),
  });

  const {
    control,
    watch,
    setValue,
    reset,
    trigger,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<ChecklistFormData>({
    resolver: zodResolver(ChecklistSchema),
  });

  console.log("errors", errors);

  const clienteCNPJ = watch("clienteCNPJ");
  const capitacao = watch("cap");
  const capPorcent = watch("capPorcent");
  const nivelImportancia = watch("nivelImportanciaId");
  const statusChecklist = watch("status");

  const {
    control: controlItem,
    handleSubmit: handleSubmitItem,
    setValue: setValueItem,
  } = useForm<ChecklistProductItemData>({
    defaultValues: {
      item: null,
    },
  });

  useEffect(() => {
    if (
      isEdit &&
      checklistData != null &&
      Array.isArray(formasEnvio) &&
      Array.isArray(modalidades) &&
      Array.isArray(responsaveis) &&
      formasEnvio.length > 0 &&
      modalidades.length > 0 &&
      responsaveis.length > 0
    ) {
      setInitialStatus(checklistData.status);
      ClienteService.list({
        cliente: checklistData.clienteCNPJ,
      }).then((data) => {
        const { formData, prdItens } = ChecklistTypesUtils.loadDataForm(
          checklistData,
          data.data,
          formasEnvio,
          modalidades,
          responsaveis
        );

        reset({
          ...formData,
          prazoEntregaDias: Number(formData.prazoEntregaDias),
        });

        setProductItems(prdItens);

      });
    }
  }, [isEdit, checklistData, formasEnvio, modalidades, responsaveis]);

  useEffect(() => {
    if (!clienteCNPJ) {
      setValue("icms", undefined);
      return;
    }

    setValue("razao", clienteCNPJ.clienteRazaoSocial ?? "");
    setValue("cod", clienteCNPJ.clienteIdERP ?? "");
    setValue("clienteIdSap", clienteCNPJ.clienteIdSap ?? "");
    setValue("clienteId", clienteCNPJ.clienteId ?? "");
    setValue("uf", clienteCNPJ.ufId ?? "");
    setValue("cnpj", clienteCNPJ.clienteCNPJ ?? "");
    setValue("totalTitulo", clienteCNPJ.totalTitulo ?? 0);

    if (clienteCNPJ.ufId) {
      AliquotaService.list(clienteCNPJ.ufId).then((icms) => {
        setValue("icms", icms);
      });
    } else {
      setValue("icms", undefined);
    }
  }, [clienteCNPJ, setValue]);


  useEffect(() => {
    recalcularDadosListagemItens();
  }, [capitacao, capPorcent]);

  useEffect(() => {
    updateTotal();
    updateErrosGrid();
  }, [productItems]);

  const [qtdPropostachecklist, setQuantidade] = useState<number>(0);
  useEffect(() => {
    carregarQuantidade();
  }, [initialStatus]);

  const dialog = useDialogConfirm<{ index: number }>();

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

  function updateErrosGrid() {
    if (errosNaGrid.length > 0) {
      setErrosNaGrid(checkErrosOnGrid());
    }
  }

  function updateTotal() {
    const newTotal = productItems.reduce(
      (acc, item) => acc + item.valorTotal,
      0
    );

    setTotal(newTotal);
  }

  async function carregarQuantidade() {
    try {
      const qtd = await ChecklistService.qtdPropostaporChecklist(id);
      setQuantidade(qtd);
    } catch (err) {
      console.error("Erro ao buscar quantidade de propostas:", err);
    }
  }

  const fieldLabels: Record<string, string> = {
    cnpj: "CNPJ",
    clienteCNPJ: "Cliente CNPJ",
    clienteId: "Código Cliente",
    razao: "Razão Social",
    uf: "UF",
    vigencia: "Vigência do contrato",
    cod: "Código ERP",
    dtAbertura: "Data de abertura",
    dtLimite: "Data limite",
    prazoEntregaDias: "Prazo entrega (dias)",
    dtCredenc: "Data de credenciamento",
    nivelImportanciaId: "Importância",
    modalidadeId: "Modalidade",
    cap: "Desconto CAP",
    processo: "Código do processo",
    edital: "Código edital",
    responsCaptacao: "Responsável captação",
    status: "Status do Checklist",
    validadeExigida: "Validade exigida",
    portalPago: "Portal Pago",
    clienteIdSap: "Código SAP",
    icms: "ICMS",
  };

  // ChecklistFormData
  async function onSubmit(data: ChecklistFormData) {
    const gridErrors = checkErrosOnGrid();
    setErrosNaGrid(gridErrors);

    const allErrors: string[] = [];

    // Erros do react-hook-form
    if (errors && Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([fieldName, error]) => {
        if (error && error.message) {
          const label = fieldLabels[fieldName] ?? fieldName;
          allErrors.push(`${label}: ${error.message}`);
        }
      });
    }

    // Erros da grid
    if (gridErrors.length > 0) {
      gridErrors.forEach((gridError, index) => {
        if (Object.keys(gridError).length > 0) {
          allErrors.push(`Item ${index + 1} possui campos obrigatórios ou inválidos`);
        }
      });
    }

    if (allErrors.length > 0) {
      setValidationErrors(allErrors);
      setOpenErrorModal(true);

      if (productItems.length === 0) {
        toast.error("Devem existir itens adicionados");
      }
      return;
    }

    const payload = ChecklistTypesUtils.toSaveApi(
      data,
      productItems,
      total
    );

    try {
      const response = await ChecklistService.save(payload);
      toast.success(response?.message);
      setInitialStatus(payload);
      refetchChecklistData();

      if (!isEdit && response?.id != null) {
        navigate(`/checklist/${response?.id}/edit`);
      }
    } catch ({ response }) {
      if (response?.data?.retornoValidacao?.errosGerais != null) {
        const { errosGerais } = response.data.retornoValidacao;

        if (Array.isArray(errosGerais) && errosGerais.length > 0) {
          const messages = errosGerais.flatMap((item) => item.split(";"));
          toast.error(() => (
            <Stack>
              <Typography fontSize="1rem">Ocorreram alguns erros ao salvar:</Typography>
              {messages.map((msg, i) => (
                <Typography key={i} fontSize="0.8rem">- {msg}</Typography>
              ))}
            </Stack>
          ));
        }
      }
    }
  }

  function onInvalid(errors: Record<string, any>) {
    const allErrors: string[] = [];

    Object.entries(errors).forEach(([fieldName, error]) => {
      if (error?.message) {
        const label = fieldLabels[fieldName] ?? fieldName;
        allErrors.push(`${label}: ${error.message}`);
      }
    });

    // ainda checa a grid
    const gridErrors = checkErrosOnGrid();
    if (gridErrors.length > 0) {
      gridErrors.forEach((gridError, index) => {
        if (Object.keys(gridError).length > 0) {
          allErrors.push(`Item ${index + 1} possui campos obrigatórios ou inválidos`);
        }
      });
      setErrosNaGrid(gridErrors);
    }

    if (productItems.length === 0) {
      allErrors.push("Devem existir itens adicionados");
    }

    if (allErrors.length > 0) {
      setValidationErrors(allErrors);
      setOpenErrorModal(true);
    }
  }



  function handleAddItem(data: ChecklistProductItemData) {
    if (data.item != null && clienteCNPJ != null && clienteCNPJ.ufId != null) {
      ProdutoService.getItemDetails({
        itemId: data.item.itemId,
        ufDestino: clienteCNPJ.ufId,
      })
        .then((response) => {
          if (response != null) {
            setProductItems([
              ...productItems,
              {
                itemId: response.itemId,
                itemNome: response.itemDescricao,
                capAplicado: response.capAplicado,
                codigoSap: response.codigoSap,
                fabricanteId: response.fabricanteId,
                laboratorio: response.fabricanteNomeAbreviado,
                valorCompraCx: response.tabelaPrecoVlrTabela,
                valorUnitDesc:
                  response.valorUnitDesc ?? response.tabelaPrecoVlrTabela,
                valorUnitario: response.tabelaPrecoVlrTabela,
                itemRegistrado: response.itemRegistrado,
                meEpp: response.meEpp,
                autorizado: response.autorizado,
                acaoJuridica: response.acaoJuridica === "s",
                licitLab: response.licitLab,
                valorTotal: 0,
                descontAcaoJurid: 0,
                regime: response.itemConv118
                  ? Regime["CONV 118"].value
                  : Regime["REGIME NORMAL"].value,
              },
            ]);
            setValueItem("item", null);
          } else {
            toast.warning(
              "Item não pode ser selecionado: É possível que não possua o preço de fábrica. Verificar o Cadastro de Itens"
            );
          }
          return response;
        })
        .catch(() => {
          toast.error(
            "Erro ao buscar os dados do item! Não foi possível adicionar."
          );
        });
    } else {
      if (clienteCNPJ == null) {
        toast.error("Selecione o Cliente antes de adicionar");
      }

      if (data.item == null) {
        toast.error("Selecione o Item para adicionar");
      }
    }
  }

  function handleNewItem() {
    setOpenFormItem(true);
  }


  async function atualizarProposta() {
    try {
      const payload = {
        checklistOrigem: id,
      };

      const response = await ChecklistService.updateProposta(payload);

      if (response?.mensagemRetorno && response?.errosGerais?.length) {
        const erros = response.errosGerais.join("\n");
        toast.error(`${response.mensagemRetorno}\n${erros}`);
        return;
      }

      toast.success("Proposta atualizada com sucesso!");
      console.log("Response:", response);
    } catch (error: any) {
      console.error("Erro ao atualizar proposta:", error);

      const data = error?.response?.data;
      if (data?.mensagemRetorno) {
        const erros = data.errosGerais?.join("\n") ?? "";
        toast.error(`${data.mensagemRetorno}\n${erros}`);
      } else {
        toast.error("Erro ao atualizar proposta. Tente novamente.");
      }
    }
  }

  function handleClose() {
    setOpenFormItem(false);
  }

  function handleAddNewItem(newItem: ChecklistItemFormData) {
    setProductItems([...productItems, newItem]);
  }

  function fetchClientes(
    query: string,
    page: number
  ): Promise<ClienteApiList[]> {
    if (query?.length >= 3) {
      return ClienteService.list({
        cliente: query,
        pageNumber: page,
        pageSize: 50,
      }).then((data) => data.data ?? []);
    }

    return Promise.resolve([]);
  }

  function fetchProdutoItens(
    query: string,
    page: number
  ): Promise<ProdutoApiList[]> {
    if (query?.length >= 3) {
      return ProdutoService.listItems({
        item: query,
        pageSize: 50,
        pageNumber: page,
      }).then((data) => data.data ?? []);
    }

    return Promise.resolve([]);
  }

  function checkErrosOnGrid() {
    const resultado =
      getListChecklistGridItemSchema(statusChecklist).safeParse(productItems);

    if (!resultado.success) {
      const gridErrors = resultado.error.issues.reduce<
        Record<string, string>[]
      >((acc, issue) => {
        const [idx, key] = issue.path;
        if (typeof idx === "number" && typeof key === "string") {
          acc[idx] = acc[idx] ?? {};
          acc[idx][key] = issue.message;
        }
        return acc;
      }, []);

      return gridErrors;
    }

    return [];
  }

  function recalcularDadosListagemItens() {
    const newList = productItems.map((item, index) =>
      processLineBeforeUpdating(item, index)
    );

    setProductItems(newList);
  }

  function processLineBeforeUpdating(
    row: ChecklistItemFormData,
    index: number
  ): ChecklistItemFormData {
    let msgAlert = "";
    let fatorDesconto = 1;
    let valorTotal = 0;
    let valorUnitDesc = Number(row.valorUnitario ?? 0);
    let qtdePorCaixa = Number(row.qtdUNDCXA ?? 0);
    let qtdeItens = Number(row.qtdEdital ?? 0);
    let descontoCAP = 0;
    let descontoAJ = 0;
    let acaoJuridica = row.acaoJuridica;
    let descontAcaoJurid = Number(row.descontAcaoJurid ?? 0);
    let capPorcentagem = Number(capPorcent ?? 0);

    if (capitacao?.value === DescontoCap.s.value) {
      if (capPorcentagem > 0 && capPorcentagem <= 100) {
        descontoCAP = capPorcentagem;
      } else {
        msgAlert +=
          "Valor do desconto CAP tem que ser um número entre 0 e 100.";
      }
    } else if (acaoJuridica) {
      if (descontAcaoJurid > 0 && descontAcaoJurid <= 100) {
        descontoAJ = descontAcaoJurid;
      } else {
        msgAlert += `Item ${index + 1
          }: Valor do desconto Ação Judicial tem que ser um número entre 0 e 100.`;
      }
    }

    if (msgAlert.length > 0) {
      toast.warning(msgAlert);

      return row;
    }

    if (capitacao?.value === DescontoCap.s.value || !acaoJuridica) {
      descontAcaoJurid = 0;
    }

    if (capitacao?.value === DescontoCap.s.value) {
      fatorDesconto = 1 - descontoCAP / 100;
    } else if (acaoJuridica) {
      fatorDesconto = 1 - descontoAJ / 100;
    }

    valorUnitDesc = valorUnitDesc * fatorDesconto;

    if (qtdePorCaixa > 0) {
      valorTotal = (valorUnitDesc / qtdePorCaixa) * qtdeItens;
    }

    return {
      ...row,
      valorTotal,
      valorUnitDesc,
      descontAcaoJurid,
    };
  }

  function handleOnConfirmDelete() {
    setProductItems(productItems.filter((_, idx) => idx !== dialog.data.index));
    dialog.handleClose();
  }

  function handleRemoveItem(index: number) {
    dialog.handleOpen({
      index,
    });
  }

  function getTableColumns() {
    const columns: AgColDef<ChecklistItemFormData, any>[] = [
      {
        field: "sequencia",
        headerName: "Seq.",
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const inputProps = useCellInputWithDebounce<ChecklistItemFormData>(
            "string",
            params,
            setProductItems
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
      { field: "codigoSap", headerName: "Cód. Sap" },
      { field: "itemNome", headerName: "Item", minWidth: 260 },
      {
        field: "licitLab",
        headerName: "Licit. Lab",
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const inputProps = useCellInputWithDebounce<ChecklistItemFormData>(
            "string",
            params,
            setProductItems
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
        field: "capAplicado",
        headerName: "Cap",
        cellRenderer: ({ data: row }) => {
          return row["capAplicado"] ? "SIM" : "NÃO";
        },
      },
      {
        field: "acaoJuridica",
        headerName: "Ação Judicial",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellCheckboxOnChange<ChecklistItemFormData>(
            row!,
            "acaoJuridica",
            rowIndex,
            true,
            setProductItems,
            processLineBeforeUpdating
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Checkbox {...inputProps} />
            </Box>
          );
        },
      },
      {
        field: "descontAcaoJurid",
        headerName: "Desc. Ação Judic.",
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data: row,
          } = params;
          const { value, ...inputProps } =
            useCellInputWithDebounce<ChecklistItemFormData>(
              "number",
              params,
              setProductItems,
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
                value={value as number}
                disabled={
                  capitacao?.value === DescontoCap.s.value || !row.acaoJuridica
                }
                min={0}
                max={100}
                suffix="%"
                {...inputProps}
              />
            </Box>
          );
        },
      },
      { field: "laboratorio", headerName: "Laboratório", minWidth: 200 },
      {
        field: "qtdUNDCXA",
        headerName: "Qtd Unit Cx",
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const { value, ...inputProps } =
            useCellInputWithDebounce<ChecklistItemFormData>(
              "number",
              params,
              setProductItems,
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
        field: "qtdEdital",
        headerName: "Qtd Edital",
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const { value, ...inputProps } =
            useCellInputWithDebounce<ChecklistItemFormData>(
              "number",
              params,
              setProductItems,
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
        field: "valorCompraCx",
        headerName: "Preço Fabrica",
        minWidth: 160,
        cellRenderer: ({ data: row }) => formatCurrency(row.valorCompraCx),
      },
      {
        field: "valorUnitDesc",
        headerName: "Vl Unit Desc.",
        minWidth: 160,
        cellRenderer: ({ data: row }) => formatCurrency(row.valorUnitDesc),
      },
      {
        field: "valorTotal",
        headerName: "Vl Total",
        minWidth: 160,
        cellRenderer: ({ data: row }) => formatCurrency(row.valorTotal),
      },
      {
        field: "meEpp",
        minWidth: 110,
        headerName: "ME EPP",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellSelectOnChange<ChecklistItemFormData>(
            row!,
            "meEpp",
            rowIndex,
            OPTIONS_ME_EPP,
            setProductItems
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
              <Select error={hasError} {...inputProps} fullWidth />
            </Box>
          );
        },
      },
      {
        field: "regime",
        headerName: "Regime",
        cellRenderer: ({ data: row }) => {
          return Regime[row["regime"]]?.label ?? "";
        },
      },
      {
        field: "dataSolicitacao",
        headerName: "Data Solicit.",
        minWidth: 225,
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const inputProps = useCellInputWithDebounce<ChecklistItemFormData>(
            "string",
            params,
            setProductItems
          );

          const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);

          const formatedProps = {
            ...inputProps,
            value: String(inputProps.value),
          };

          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <InputDate error={hasError} {...formatedProps} />
            </Box>
          );
        },
      },
      {
        field: "estabelecimentoId",
        headerName: "Loja",
        minWidth: 120,
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellSelectOnChange<ChecklistItemFormData>(
            row!,
            "estabelecimentoId",
            rowIndex,
            estabelecimentos,
            setProductItems
          );
          const hasError = Boolean(
            errosNaGrid[rowIndex]?.["estabelecimentoId"]
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
            >
              <Select
                error={hasError}
                {...inputProps}
                fullWidth
                MenuProps={{
                  PaperProps: {
                    sx: {
                      maxHeight: 400
                    }
                  },
                }}
              />
            </Box>
          );
        },
      },
      {
        field: "autorizado",
        headerName: "Autorizado",
        minWidth: 160,
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellSelectOnChange<ChecklistItemFormData>(
            row!,
            "autorizado",
            rowIndex,
            OPTIONS_AUTORIZADO_GRID,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.["autorizado"]);
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
            >
              <Select error={hasError} {...inputProps} fullWidth />
            </Box>
          );
        },
      },
      {
        field: "dataRetornoLab",
        headerName: "Data Retorno Lab",
        minWidth: 225,
        cellRenderer: (params: ICellRendererParams) => {
          const {
            node: { rowIndex },
            colDef: { field },
          } = params;
          const inputProps = useCellInputWithDebounce<ChecklistItemFormData>(
            "string",
            params,
            setProductItems,
            processLineBeforeUpdating
          );

          const formatedProps = {
            ...inputProps,
            value: String(inputProps.value),
          };

          const hasError = Boolean(errosNaGrid[rowIndex]?.[field]);
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <InputDate error={hasError} {...formatedProps} />
            </Box>
          );
        },
      },
      {
        field: "itemId",
        headerName: "Excluir",
        minWidth: 100,
        cellRenderer: ({
          data: row,
          node: { rowIndex },
        }): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <IconButton onClick={() => handleRemoveItem(rowIndex)}>
              <MdDelete />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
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

  function renderProdutoItemOption(props, option: ProdutoApiList) {
    return (
      <li {...props}>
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
                <strong>Código:</strong> {option.itemId}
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
                <strong>Fabricante:</strong> {option.fabricanteNomeAbreviado}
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
                <strong>Família:</strong> {option.familiaComercialDescricao}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </li>
    );
  }

  return (
    <>
      <Stack direction="column" flexGrow={1} gap={"14px"}>
        <Stack>
          <Grid container spacing="14px">
            <Grid
              size={{
                lg: 12,
                md: 12,
                xs: 12,
              }}
              container
              spacing="14px"
            >
              <Grid
                size={{
                  lg: 12,
                  md: 12,
                  xs: 12,
                }}
                container
                spacing="14px"
              >
                <Card>
                  <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                    <Grid
                      size={{
                        lg: 4,
                        md: 4,
                        xs: 12,
                      }}
                    >
                      <strong>
                        {id ? `CheckList ID: ${id}` : "Novo CheckList"}
                      </strong>
                    </Grid>
                    <Grid
                      size={{
                        lg: 4,
                        md: 4,
                        xs: 12,
                      }}
                    >
                      <AutocompleteControl
                        control={control}
                        label="Status do Checklist"
                        name="status"
                        options={OPTIONS_STATUS}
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
                        direction={"row"}
                        justifyContent={"center"}
                        alignItems={"center"}
                        gap={"5px"}
                      >
                        {id && (
                          <Button variant="contained" color="primary">
                            Imprimir
                          </Button>
                        )}

                        {qtdPropostachecklist > 0 &&
                          (initialStatus === "ini" || initialStatus === "pro") && (
                            <Button variant="contained" color="primary" onClick={() => atualizarProposta()}>
                              Atualizar Proposta
                            </Button>
                          )}

                        <Button
                          component={RouterLink}
                          href="/checklist"
                          variant="outlined"
                          color="primary"
                        >
                          Voltar
                        </Button>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() => {
                            reset({
                              status: undefined,
                              clienteCNPJ: {
                                clienteCNPJ: "",
                                clienteId: undefined,
                                clienteIdERP: undefined,
                                clienteIdSap: undefined,
                                clienteRazaoSocial: undefined,
                                totalTitulo: undefined,
                              },
                              razao: undefined,
                              cod: undefined,
                              clienteIdSap: undefined,
                              clienteId: undefined,
                              uf: undefined,
                              cnpj: undefined,
                              icms: undefined,
                              modalidadeId: undefined,
                              observacao: undefined,
                              pathArquivos: undefined,
                              edital: undefined,
                              processo: undefined,
                              totalTitulo: undefined,
                              titulosAcima: undefined,
                              dtAbertura: undefined,
                              dtLimite: undefined,
                              dtCredenc: undefined,
                              dtEnvioDoc: undefined,
                              prazoEntregaDias: undefined,
                              formaEnvioId: undefined,
                              vigencia: undefined,
                              cap: undefined,
                              capPorcent: undefined,
                              nivelImportanciaId: undefined,
                              responsConferenc1: undefined,
                              responsConferenc2: undefined,
                              responsCaptacao: undefined,
                              responsAutoriz: undefined,
                              validadeExigida: undefined,
                              portalPago: undefined,
                            });
                            setProductItems([]);
                            setValueItem("item", null);
                            setTotal(0);
                            setErrosNaGrid([]);
                          }}
                        >
                          Limpar
                        </Button>
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={handleSubmit(onSubmit, onInvalid)}
                        >
                          Salvar
                        </Button>
                      </Stack>
                    </Grid>
                  </Grid>
                </Card>

                <Grid
                  size={{
                    lg: 9,
                    md: 9,
                    xs: 12,
                  }}
                  container
                  spacing="14px"
                >
                  <Card>
                    <Stack>
                      <Typography
                        sx={{ fontSize: 18 }}
                        color="var(--mui-palette-primary-main)"
                      >
                        <strong>Dados do cliente</strong>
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
                        <AsyncAutocompleteControl<ClienteApiList>
                          control={control}
                          name="clienteCNPJ"
                          label="CNPJ"
                          fetchOptions={fetchClientes}
                          getOptionLabel={(opt) => `${opt.clienteCNPJ}`}
                          getOptionKey={(opt) => opt.ufId}
                          helperText={
                            clienteCNPJ
                              ? ""
                              : "Digite no mínimo 3 letras para buscar"
                          }
                          paginated
                          renderOption={renderClientOption}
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
                          label="Razão Social"
                          name="razao"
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
                          label="Codigo ERP"
                          name="cod"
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
                          label="UF"
                          name="uf"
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
                          key={clienteCNPJ?.clienteId || 'empty'}
                          control={control}
                          label="ICMS"
                          name="icms"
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
                          label="Código SAP"
                          name="clienteIdSap"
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
                        <AutocompleteControl
                          control={control}
                          label="Modalidade"
                          name="modalidadeId"
                          options={modalidades}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
                <Grid
                  size={{
                    lg: 3,
                    md: 3,
                    xs: 12,
                  }}
                  container
                >
                  <Card>
                    <Stack>
                      <Typography
                        sx={{ fontSize: 18 }}
                        color="var(--mui-palette-primary-main)"
                      >
                        Observações Internas
                      </Typography>
                    </Stack>
                    <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
                      <Grid
                        size={{
                          lg: 12,
                          md: 12,
                          xs: 12,
                        }}
                      >
                        <InputControl
                          multiline
                          maxRows={5}
                          control={control}
                          name="observacao"
                        />
                      </Grid>
                      <Grid
                        size={{
                          lg: 12,
                          md: 12,
                          xs: 12,
                        }}
                      >
                        <InputControl
                          control={control}
                          label="Link da pasta"
                          name="pathArquivos"
                        />
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              </Grid>

              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    <strong>Dados do edital</strong>
                  </Typography>
                </Stack>
                <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputControl
                        control={control}
                        label="Código edital"
                        name="edital"
                      />
                      <InputControl
                        control={control}
                        label="Código do processo"
                        name="processo"
                      />
                    </Card>
                  </Grid>

                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputNumberControl
                        control={control}
                        label="Total em títulos"
                        name="totalTitulo"
                        min={0}
                        max={999999999999999999}
                        disabled
                      />
                      <InputNumberControl
                        control={control}
                        label="Títulos acima 90d"
                        name="titulosAcima"
                        min={0}
                        max={999999999999999999}
                      />
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputDateTimeControl
                        control={control}
                        label="Data de abertura"
                        name="dtAbertura"
                      />
                      <InputDateTimeControl
                        control={control}
                        label="Data limite"
                        name="dtLimite"
                      />
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputDateControl
                        control={control}
                        label="Data do credenciamento"
                        name="dtCredenc"
                      />
                      <InputDateControl
                        control={control}
                        label="Data envio documentos"
                        name="dtEnvioDoc"
                      />
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputNumberControl
                        control={control}
                        label="Prazo entrega (dias)"
                        name="prazoEntregaDias"
                        decimalScale={0}
                        max={9999999999}
                        min={0}
                      />
                      <AutocompleteControl
                        control={control}
                        label="Forma de envio"
                        name="formaEnvioId"
                        options={formasEnvio}
                      />
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputControl
                        control={control}
                        label="Vigência do contrato"
                        name="vigencia"
                      />
                      <AutocompleteControl
                        control={control}
                        label="Desconto CAP"
                        name="cap"
                        options={OPTIONS_DESCONTO_CAP}
                      />
                      <Box
                        sx={{
                          display:
                            capitacao?.value === DescontoCap.s.value
                              ? "block"
                              : "none",
                        }}
                      >
                        <InputNumberControl
                          control={control}
                          label="Percent. desconto CAP"
                          name="capPorcent"
                          min={0}
                          max={100}
                          suffix="%"
                          disabled={capitacao?.value !== DescontoCap.s.value}
                        />
                      </Box>
                    </Card>
                  </Grid>

                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <AutocompleteControl
                        control={control}
                        label="Importância"
                        name="nivelImportanciaId"
                        options={OPTIONS_NIVEL_IMPORTANCIA}
                      />
                      {(nivelImportancia?.value ==
                        NivelImportancia.Alto.value ||
                        nivelImportancia?.value ==
                        NivelImportancia.MuitoAlto.value) && (
                          <InputControl
                            control={control}
                            label="Responsável conferência (1)"
                            name="responsConferenc1"
                          />
                        )}

                      {nivelImportancia?.value ==
                        NivelImportancia.MuitoAlto.value && (
                          <InputControl
                            control={control}
                            label="Responsável conferência (2)"
                            name="responsConferenc2"
                          />
                        )}
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <Card>
                      <InputControl
                        control={control}
                        label="Responsável captação"
                        name="responsCaptacao"
                      />
                      <AutocompleteControl
                        control={control}
                        label="Responsável processo"
                        name="responsAutoriz"
                        options={responsaveis}
                      />
                    </Card>
                  </Grid>
                  <Grid
                    size={{
                      lg: 4,
                      md: 4,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <InputControl
                      control={control}
                      label="Validade exigida"
                      name="validadeExigida"
                      multiline
                      minRows={5}
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 2,
                      md: 2,
                      xs: 12,
                    }}
                    marginTop={"1rem"}
                  >
                    <AutocompleteControl
                      control={control}
                      label="Portal pago"
                      name="portalPago"
                      options={OPTIONS_PORTAL_PAGO}
                    />
                  </Grid>
                </Grid>
              </Card>
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    <strong>Dados dos itens</strong>
                  </Typography>
                </Stack>
                <Stack>
                  <Stack>
                    <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                      <Grid
                        size={{
                          lg: 6,
                          md: 6,
                          xs: 12,
                        }}
                      >
                        <AsyncAutocompleteControl<ProdutoApiList>
                          key={productItems.length}
                          control={controlItem}
                          label="Item"
                          name="item"
                          fetchOptions={fetchProdutoItens}
                          getOptionLabel={(opt) => `${opt.itemDescricao}`}
                          getOptionKey={(opt) => opt.itemId}
                          helperText="Digite no mínimo 3 letras para buscar"
                          paginated
                          renderOption={renderProdutoItemOption}
                        />
                      </Grid>
                      <Grid
                        size={{
                          lg: 6,
                          md: 6,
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
                            <Button
                              variant="outlined"
                              startIcon={<MdCheck />}
                              onClick={handleSubmitItem(handleAddItem)}
                            >
                              Adicionar
                            </Button>
                          </Stack>
                          <Stack
                            sx={{ height: "100%" }}
                            justifyContent="center"
                          >
                            <Button
                              variant="outlined"
                              startIcon={<RiAddFill />}
                              onClick={handleNewItem}
                            >
                              Novo
                            </Button>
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
                                Valor total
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
                                {formatCurrency(total)}
                              </Stack>
                            </Stack>
                          </Stack>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Stack>
                  <Stack sx={{ marginTop: 2 }}>
                    <AgTable<ChecklistItemFormData>
                      columnDefs={getTableColumns()}
                      rowData={productItems}
                      totalCount={productItems.length}
                      paginationType="infinite"
                      pageSize={productItems.length}
                    />
                  </Stack>
                </Stack>
              </Card>
            </Grid>
          </Grid>
        </Stack>
      </Stack>
      <ErrorModal
        open={openErrorModal}
        onClose={() => setOpenErrorModal(false)}
        errors={validationErrors}
      />
      <ChecklistNewItemForm
        open={openFormItem}
        onClose={handleClose}
        onSave={handleAddNewItem}
      />
      {renderedDialogConfirmDelete}
    </>
  );
}
