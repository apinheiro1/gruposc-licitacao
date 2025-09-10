import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid, IconButton, Tooltip } from "@mui/material";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  AsyncAutocompleteControl,
  AsyncAutocompleteRef,
  AutocompleteControl,
  Button,
  ICellRendererParams,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaCheck } from "react-icons/fa";
import AutoSizer from "react-virtualized-auto-sizer";
import FabricanteService from "../../services/FabricanteService";
import { useQuery } from "@tanstack/react-query";
import { OptionSchema } from "../../../../../globalTypes/OptionSchema";
import z from "zod";
import { toast } from "react-toastify";
import { ClienteApiList, SelectOptionTypeData } from "../ContratoForm.Schema";
import { FiliaisApiList } from "../../types/FiliaisTypes";
import ItemPedidoService from "../../services/ItemPedidoService";
import { ClienteEnderecoPadraoApi } from "../../types/ClienteTypes";
import { ItemPedidosApiList } from "../../types/ItemPedidoTypes";

const FilterSchema = z.object({
  nomeComercial: OptionSchema.nullable().optional(),
  nomeQuimico: OptionSchema.nullable().optional(),
  fabricante: OptionSchema.nullable().optional(),
});

type FilterType = z.infer<typeof FilterSchema>;

const defaultFilters: Partial<FilterType> = {
  fabricante: null,
  nomeComercial: null,
  nomeQuimico: null,
};

interface ContratoPesquisaItemProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: ItemPedidosApiList) => void;
  fabricantes: SelectOptionTypeData[];
  clienteIdHeader: ClienteApiList | null;
  estabelecimentoId: SelectOptionTypeData;
  enderecoPadraoClienteHeader: ClienteEnderecoPadraoApi;
}

export function ContratoPesquisaItem({
  open,
  onClose,
  fabricantes,
  onSelectItem,
  clienteIdHeader,
  estabelecimentoId,
  enderecoPadraoClienteHeader,
}: ContratoPesquisaItemProps) {
  const nomeQuimicoRef = useRef<AsyncAutocompleteRef>(null);
  const nomeComercialRef = useRef<AsyncAutocompleteRef>(null);

  const pageSize = 50;

  const [filters, setFilters] = useState<Partial<FilterType>>(defaultFilters);

  const { control, watch, handleSubmit, setValue, reset } = useForm<FilterType>(
    {
      defaultValues: defaultFilters,
      resolver: zodResolver(FilterSchema),
    }
  );

  const { data, isLoading, refetch } = useQuery<ItemPedidosApiList[]>({
    queryKey: ["ItemPedidos"],
    queryFn: () =>
      ItemPedidoService.getItem({
        itemId: String(filters?.nomeComercial?.value),
        clienteId: clienteIdHeader.clienteId,
        ufOrigem: (estabelecimentoId?.data as FiliaisApiList)?.ufId,
        ufDestino: enderecoPadraoClienteHeader.ufId,
        isContrato: true,
      }),
    enabled: false,
  });

  const fabricante = watch("fabricante");
  const nomeQuimico = watch("nomeQuimico");
  const nomeComercial = watch("nomeComercial");

  useEffect(() => {
    refetch();
  }, [filters]);

  useEffect(() => {
    nomeQuimicoRef.current?.cleanInput();
    nomeComercialRef.current?.cleanInput();
    setValue("nomeQuimico", null);
    setValue("nomeComercial", null);
  }, [fabricante]);

  useEffect(() => {
    nomeComercialRef.current?.cleanInput();
    setValue("nomeComercial", null);
  }, [nomeQuimico]);

  function fetchNomesQuimicos(
    query: string,
    page: number
  ): Promise<SelectOptionType[]> {
    return FabricanteService.listNomesQuimicos({
      descricao: query?.length > 0 ? query : null,
      fabricanteId: fabricante?.value ?? null,
      pageNumber: page,
      pageSize,
    }).then(
      ({ data }) =>
        data?.map?.((item) => ({
          label: item.familiaMaterialDescricao,
          value: item.familiaMaterialId,
        })) ?? []
    );
  }

  function fetchNomesComerciais(
    query: string,
    page: number
  ): Promise<SelectOptionType[]> {
    return FabricanteService.listNomeComercial({
      descricao: query?.length > 0 ? query : null,
      fabricanteId: fabricante?.value ?? null,
      familiaMaterialId: nomeQuimico?.value ?? null,
      pageNumber: page,
      pageSize,
    }).then(
      ({ data }) =>
        data?.map?.((item) => ({
          label: item.itemDescricao,
          value: item.itemId,
        })) ?? []
    );
  }

  function handleClose() {
    onClose?.();
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function handleSearch(data: FilterType) {
    if (nomeComercial == null) {
      toast.error("Selecione um Nome Comercial!");
    }
    if (clienteIdHeader == null) {
      toast.error("Cliente não selecionado!");
    } else {
      setFilters(data);
    }
  }

  function handleSelectItem(item: ItemPedidosApiList) {
    onSelectItem?.(item);
    onClose();
  }

  const columns: AgColDef<ItemPedidosApiList>[] = [
    { field: "itemId", headerName: "Código" },
    { field: "itemDescricao", headerName: "Item" },
    { field: "unidadeMedidaSigla", headerName: "Un" },
    { field: "familiaMaterialDescricao", headerName: "Família Material" },
    { field: "grupoEstoqueDescricao", headerName: "Grupo Estoque" },
    { field: "fabricanteNomeAbreviado", headerName: "Fabricante" },
    { field: "precoFabrica", headerName: "Preço Fábrica" },
    {
      field: "itemId",
      headerName: "Selecionar",
      maxWidth: 80,
      minWidth: 80,
      cellRenderer: (params: ICellRendererParams) => (
        <Stack direction="row">
          <Tooltip title="Selecionar Item">
            <IconButton
              color="success"
              onClick={() => handleSelectItem(params?.data)}
            >
              <FaCheck size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Contrato X Itens"
      open={open}
      onClose={handleClose}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Stack direction="row" gap="16px">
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
                label="Fabricante"
                name="fabricante"
                options={fabricantes}
                getOptionLabel={(op) =>
                  op?.label != null ? String(op.label) : ""
                }
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <AsyncAutocompleteControl<SelectOptionType>
                key={`${fabricante?.value}`}
                control={control}
                label="Nome Químico"
                name="nomeQuimico"
                fetchOptions={fetchNomesQuimicos}
                getOptionLabel={(opt) => String(opt?.label ?? "")}
                getOptionKey={(opt) => opt?.value}
                paginated
                ref={nomeQuimicoRef}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <AsyncAutocompleteControl<SelectOptionType>
                key={`${fabricante?.value}-${nomeQuimico?.value}`}
                control={control}
                label="Nome Comercial"
                name="nomeComercial"
                fetchOptions={fetchNomesComerciais}
                getOptionLabel={(opt) => String(opt?.label ?? "")}
                getOptionKey={(opt) => opt?.value}
                paginated
                ref={nomeComercialRef}
              />
            </Grid>
          </Grid>
          <Stack direction="row" gap="16px" alignItems="center">
            <Button variant="outlined" color="primary" onClick={handleClear}>
              Limpar
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit(handleSearch)}
            >
              Pesquisar
            </Button>
          </Stack>
        </Stack>
        <Stack flex={1}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<ItemPedidosApiList>
                columnDefs={columns}
                rowData={data}
                totalCount={data?.length ?? 0}
                pageSize={pageSize}
                paginationType="infinite"
                loading={isLoading}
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
