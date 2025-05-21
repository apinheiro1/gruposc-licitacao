import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import debounce from "lodash/debounce";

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
  InputMoneyControl,
  Select,
  SelectControl,
  SelectOptionType,
  SubHeader,
  Table,
  TableColumnDef,
  formatCurrency,
} from "gruposc-ui";
import React, {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { RouterLink } from "@/components";
import { Grid2 as Grid, IconButton } from "@mui/material";
import { RiAddFill } from "react-icons/ri";
import { Box, height } from "@mui/system";
import { PiPencilSimple } from "react-icons/pi";
import { MdCheck, MdDelete } from "react-icons/md";

import {
  ChecklistFormData,
  ChecklistItemFormData,
  ChecklistProductItemData,
  ChecklistProductItemSchema,
  ChecklistSchema,
  defaultChecklistFormData,
} from "./ChecklistForm.Schema";
import { ClienteApiList } from "../types/ClienteTypes";
import { useQuery } from "@tanstack/react-query";
import ClienteService from "../services/ClienteService";
import ModalidadeService from "../services/ModalidadeService";
import { Label } from "@mui/icons-material";
import ResponsavelProcessoService from "../services/ResponsavelProcessoService";
import {
  ChecklistStatus,
  DescontoCap,
  NivelImportancia,
  PortalPago,
} from "../constants/ChecklistConstants";
import FormaEnvioService from "../services/FormaEnvioService";
import { ChecklistItemForm } from "./ChecklistItemForm";
import { ProdutoApiList } from "../types/ProdutoTypes";
import ProdutoService from "../services/ProdutoService";
import { toast } from "react-toastify";
import { useCellInputOnBlur } from "./useCellInputOnBlur";

const OPTIONS_PORTAL_PAGO = Object.values(PortalPago);
const OPTIONS_DESCONTO_CAP = Object.values(DescontoCap);
const OPTIONS_STATUS = Object.values(ChecklistStatus);
const OPTIONS_NIVEL_IMPORTANCIA = Object.values(NivelImportancia);

export default function ChecklistForm() {
  useDispatchRouteChangeEvent({ data: { title: "Cadastrar  Checklist" } });
  const [openFormItem, setOpenFormItem] = useState(false);
  const [productItems, setProductItems] = useState<ChecklistItemFormData[]>([]);
  const [editIndex, setEditIndex] = useState<number>(null);
  // const { data } = useVMIClienteQuery();

  const { data: formasEnvio } = useQuery<SelectOptionType[]>({
    queryKey: ["formasEnvio"],
    queryFn: () =>
      FormaEnvioService.list().then((data) =>
        data.map((item) => ({
          label: item.descricao,
          value: item.id,
        }))
      ),
  });

  const { data: modalidades } = useQuery<SelectOptionType[]>({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: responsaveis } = useQuery<SelectOptionType[]>({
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
    handleSubmit,
    setValue,
    formState: { isSubmitted, errors },
  } = useForm<ChecklistFormData>({
    // defaultValues: defaultChecklistFormData,
    resolver: zodResolver(ChecklistSchema),
  });

  const clienteCNPJ = watch("clienteCNPJ");
  const capitacao = watch("cap");
  const nivelImportancia = watch("nivelImportanciaId");
  // const icms = watch("icms");

  // console.log("icms", icms);
  console.log("errors", errors);

  const {
    control: controlItem,
    handleSubmit: handleSubmitItem,
    // formState: { isSubmitted },
  } = useForm<ChecklistProductItemData>({
    defaultValues: {
      item: null,
    },
    // resolver: zodResolver(ChecklistProductItemSchema),
  });

  const renderActions = useMemo(() => {
    return (
      <>
        {/* <Link to="/premissas"> */}
        <Button
          component={RouterLink}
          href="/checklist"
          variant="outlined"
          color="primary"
        >
          Cancelar
        </Button>
        {/* </Link> */}
        <Button
          variant="contained"
          color="primary"
          disabled={isSubmitted}
          onClick={handleSubmit(onSubmit)}
        >
          Salvar
        </Button>
      </>
    );
  }, []);

  useEffect(() => {
    setValue("razao", clienteCNPJ?.clienteRazaoSocial ?? "");
    setValue("cod", clienteCNPJ?.clienteIdERP ?? "");
    setValue("clienteIdSap", clienteCNPJ?.clienteIdSap ?? "");
    setValue("uf", clienteCNPJ?.ufId ?? "");
  }, [clienteCNPJ]);

  function onSubmit(data: ChecklistFormData) {
    console.log("data", data);
  }

  function handleAddItem(data: ChecklistProductItemData) {
    console.log("data", data);
    // toast.success("VAIIII");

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
              },
            ]);
            console.log("res", response);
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

      // setProductItems([
      //   ...productItems,
      //   {
      //     itemId: data.item.itemId,
      //     itemNome: data.item.itemDescricao,
      //   },
      // ]);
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

  function handleClose() {
    setOpenFormItem(false);
  }

  function fetchClientes(
    query: string,
    page: number
  ): Promise<ClienteApiList[]> {
    if (query?.length >= 3) {
      return ClienteService.list({
        cnpj: query,
        idIERP: query,
        razaoSocial: query,
      })
        .then((data) => data ?? [])
        .catch(() => []);
    }

    return Promise.resolve([]);
  }

  function fetchProdutoItens(
    query: string,
    page: number
  ): Promise<ProdutoApiList[]> {
    if (query?.length >= 3) {
      return ProdutoService.listItems({
        // id: query,
        descricao: query,
      })
        .then((data) => data ?? [])
        .catch(() => []);
    }

    return Promise.resolve([]);
  }

  function getTableColumns() {
    const columns: AgColDef<ChecklistItemFormData, any>[] = [
      {
        field: "sequencia",
        headerName: "Seq.",
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "sequencia",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input {...inputProps} />
            </Box>
          );
        },
      },
      { field: "itemId", headerName: "Código" },
      { field: "codigoSap", headerName: "Cód. Sap" },
      { field: "itemNome", headerName: "Item" },
      {
        field: "licitLab",
        headerName: "Licit. Lab",
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "licitLab",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input {...inputProps} />
            </Box>
          );
        },
      },
      { field: "capAplicado", headerName: "Cap" },
      { field: "acaoJuridica", headerName: "Ação Judicial" },
      {
        field: "descontAcaoJurid",
        headerName: "Desc. Ação Judic.",
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "descontAcaoJurid",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input {...inputProps} />
            </Box>
          );
        },
      },
      { field: "laboratorio", headerName: "Laboratório" },
      {
        field: "qtdUNDCXA",
        headerName: "Qtd Unit Cx",
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "qtdUNDCXA",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input {...inputProps} />
            </Box>
          );
        },
      },
      {
        field: "qtdEdital",
        headerName: "Qtd Edital",
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "qtdEdital",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input {...inputProps} />
            </Box>
          );
        },
      },
      {
        field: "valorCompraCx",
        headerName: "Preço Fabrica",
        cellRenderer: ({ data: row }) => formatCurrency(row.valorCompraCx),
      },
      {
        field: "valorUnitDesc",
        headerName: "Vl Unit Desc.",
        cellRenderer: ({ data: row }) => formatCurrency(row.valorUnitDesc),
      },
      {
        field: "valorTotal",
        headerName: "Vl Total",
        cellRenderer: ({ data: row }) => formatCurrency(row.valorTotal),
      },
      { field: "meEpp", headerName: "ME EPP" },
      { field: "regime", headerName: "Regime" },
      {
        field: "dataSolicitacao",
        headerName: "Data Solicit.",
        minWidth: 200,
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "dataSolicitacao",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input type="date" {...inputProps} />
            </Box>
          );
        },
      },
      { field: "fabricanteId", headerName: "Loja" },
      { field: "autorizado", headerName: "Autouz." },
      {
        field: "dataRetornoLab",
        headerName: "Data Retorno Lab",
        minWidth: 200,
        cellRenderer: ({ data: row }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            "dataRetornoLab",
            "checkListId",
            setProductItems
          );
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Input type="date" {...inputProps} />
            </Box>
          );
        },
      },
      {
        field: "itemId",
        headerName: "Actions",
        maxWidth: 120,
        minWidth: 120,
        width: 120,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <Link to={`/checklist/${row.checkListId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
            <IconButton>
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
      <li {...props}>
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
          <SubHeader
            actions={renderActions}
            goToBackLabel="Voltar"
            goToBackHref="/checklist"
            routerLink={RouterLink}
          />
        </Stack>
        <Stack>
          <Grid container spacing="14px">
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
                    Dados do cliente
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
                      helperText="Digite no mínimo 3 letras para buscar"
                      paginated={false}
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
                    
                    {/* <InputMoneyControl
                      control={control}
                      label="ICMS"
                      name="icms"
                      // disabled
                    /> */}
                    <InputControl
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
                </Grid>
              </Card>
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    Dados do edital
                  </Typography>
                </Stack>
                <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Código edital"
                      name="edital"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Código do processo"
                      name="processo"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Total em títulos"
                      name="totalTitulo"
                      disabled
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Títulos acima 90d"
                      name="titulosAcima"
                      type="number"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data de abertura"
                      name="dtAbertura"
                      type="datetime-local"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data limite"
                      name="dtLimite"
                      type="datetime-local"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data do credenciamento"
                      name="dtCredenc"
                      type="date"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data envio documentos"
                      name="dtEnvioDoc"
                      type="date"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Prazo entrega (dias)"
                      name="prazoEntregaDias"
                      type="number"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <AutocompleteControl
                      control={control}
                      label="Forma de envio"
                      name="formaEnvioId"
                      options={formasEnvio}
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Vigência do contrato"
                      name="vigencia"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <AutocompleteControl
                      control={control}
                      label="Desconto CAP"
                      name="cap"
                      options={OPTIONS_DESCONTO_CAP}
                    />
                  </Grid>

                  {capitacao?.value === DescontoCap.sim.value && (
                    <Grid
                      size={{
                        lg: 3,
                        md: 3,
                        xs: 12,
                      }}
                    >
                      <InputControl
                        control={control}
                        label="Percent. desconto CAP"
                        name="capPorcent"
                      />
                    </Grid>
                  )}
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <AutocompleteControl
                      control={control}
                      label="Importância"
                      name="nivelImportanciaId"
                      options={OPTIONS_NIVEL_IMPORTANCIA}
                    />
                  </Grid>
                  {(nivelImportancia?.value == NivelImportancia.alto.value ||
                    nivelImportancia?.value ==
                      NivelImportancia.muitoAlto.value) && (
                    <Grid
                      size={{
                        lg: 3,
                        md: 3,
                        xs: 12,
                      }}
                    >
                      <InputControl
                        control={control}
                        label="Responsável conferência (1)"
                        name="responsConferenc1"
                      />
                    </Grid>
                  )}

                  {nivelImportancia?.value ==
                    NivelImportancia.muitoAlto.value && (
                    <Grid
                      size={{
                        lg: 3,
                        md: 3,
                        xs: 12,
                      }}
                    >
                      <InputControl
                        control={control}
                        label="Responsável conferência (2)"
                        name="responsConferenc2"
                      />
                    </Grid>
                  )}
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Responsável captação"
                      name="responsCaptacao"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <AutocompleteControl
                      control={control}
                      label="Responsável processo"
                      name="responsAutoriz"
                      options={responsaveis}
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Validade exigida"
                      name="validadeExigida"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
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
                    Dados dos itens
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
                          control={controlItem}
                          label="Item"
                          name="item"
                          fetchOptions={fetchProdutoItens}
                          getOptionLabel={(opt) => `${opt.itemDescricao}`}
                          getOptionKey={(opt) => opt.itemId}
                          helperText="Digite no mínimo 3 letras para buscar"
                          paginated={false}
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
                                R$ 1.100.450,00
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

            <Grid
              size={{
                lg: 3,
                md: 3,
                xs: 12,
              }}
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
                      control={control}
                      label="Observação"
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
        </Stack>
      </Stack>
      <ChecklistItemForm
        open={openFormItem}
        onClose={handleClose}
        item={productItems[editIndex] ?? null}
      />
    </>
  );
}
