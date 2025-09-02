import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid, IconButton, Tooltip } from "@mui/material";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  AutocompleteControl,
  Button,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaCheck } from "react-icons/fa";
import AutoSizer from "react-virtualized-auto-sizer";
import FabricanteService from "../../services/FabricanteService";
import { useQuery } from "@tanstack/react-query";
import { OptionSchema } from "../../../../../globalTypes/OptionSchema";
import z from "zod";
import { toast } from "react-toastify";
import { ClienteApiList } from "../ContratoForm.Schema";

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
  onSelectItem: (item: any) => void;
  fabricantes: SelectOptionType[];
  clienteIdHeader: ClienteApiList | null;
}

export function ContratoPesquisaItem({
  open,
  onClose,
  fabricantes,
  onSelectItem,
  clienteIdHeader,
}: ContratoPesquisaItemProps) {
  const [count, setCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [data, setData] = useState([]);
  const pageSize = 50;
  const [loadingItens, setLoadingItens] = useState(false);

  const [filters, setFilters] = useState<Partial<FilterType>>(defaultFilters);

  const { control, watch, handleSubmit, setValue, reset } = useForm<FilterType>(
    {
      defaultValues: defaultFilters,
      resolver: zodResolver(FilterSchema),
    }
  );

  const fabricante = watch("fabricante");
  const nomeComercial = watch("nomeComercial");

  const { data: nomesQuimicos, isLoading: isLoadingNomesQuimicos } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ["nomesQuimicos", fabricante],
    queryFn: () =>
      FabricanteService.listNomesQuimicos(fabricante.value).then((data) =>
        data.map((item) => ({
          label: item.familiaMaterialDescricao,
          value: item.familiaMaterialId,
        }))
      ),
    enabled: fabricante != null,
  });

  const { data: nomesComerciais } = useQuery<SelectOptionType[]>({
    queryKey: ["nomesComerciais"],
    queryFn: () =>
      FabricanteService.listNomeComercial().then((data) =>
        data.map((item) => ({
          label: item.familiaMaterialDescricao,
          value: item.familiaMaterialId,
        }))
      ),
  });

  useEffect(() => {
    handleGetData(1);
    setData([]);
    setCount(0);
  }, [filters]);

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
    } if (clienteIdHeader == null){
      toast.error("Cliente não selecionado!");
    } else {
      setFilters(data);
    }
  }

  async function handleGetData(page: number) {
    setLoadingItens(true);

    try {
      const response = await FabricanteService.listItens({
        fabricanteId: filters?.fabricante?.value ?? null,
        familiaMaterialId: filters?.nomeComercial?.value ?? null,
        itemId: filters?.nomeQuimico?.value ?? null,
        pageNumber: page,
        pageSize,
      });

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
      setLoadingItens(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  const columns: AgColDef<any>[] = [
    { field: "codigo", headerName: "Código" },
    { field: "item", headerName: "Item" },
    { field: "un", headerName: "Un" },
    { field: "familiaMaterial", headerName: "Família Material" },
    { field: "grupoEstoque", headerName: "Grupo Estoque" },
    { field: "fabricante", headerName: "Fabricante" },
    { field: "precoFabrica", headerName: "Preço Fábrica" },
    {
      field: "codigo",
      headerName: "Selecionar",
      maxWidth: 80,
      minWidth: 80,
      cellRenderer: () => (
        <Stack direction="row">
          <Tooltip title="Selecionar Item">
            <IconButton color="success" onClick={() => {}}>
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
              <AutocompleteControl
                control={control}
                label="Nome Químico"
                name="nomeQuimico"
                options={nomesQuimicos ?? []}
                getOptionLabel={(op) =>
                  op?.label != null ? String(op.label) : ""
                }
                disabled={fabricante == null || isLoadingNomesQuimicos}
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
                label="Nome Comercial"
                name="nomeComercial"
                options={nomesComerciais ?? []}
                getOptionLabel={(op) =>
                  op?.label != null ? String(op.label) : ""
                }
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
              <AgTable
                columnDefs={columns}
                rowData={data}
                totalCount={1}
                paginationType="infinite"
                onGetData={handleGetData}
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
