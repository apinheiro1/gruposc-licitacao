import { Stack } from "@mui/system";
import {
  CardFilter,
  InputControl,
  AgTable,
  AgColDef,
  AutocompleteControl,
  SelectOptionType,
  AsyncAutocompleteRef,
  AsyncAutocompleteControl,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Grid2 as Grid, IconButton } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useRef } from "react";
import {
  DadosLojaApiList,
  DadosLojaFormDefaultList,
  DadosLojaFormList,
} from "../types/DadosLojaTypes";
import dadosLojaService from "../services/DadosLojaService";
import AutoSizer from "react-virtualized-auto-sizer";
import { useNavigate } from "react-router";
import { PiPencilSimple } from "react-icons/pi";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const componentRoles = {
  visualizar:
    roleConstants.licitacao.estabelecimentos_cnpj
      .ocx_vendas_licitacoes_dadosloja_visualizar,
  editar:
    roleConstants.licitacao.estabelecimentos_cnpj
      .ocx_vendas_licitacoes_dadosloja_editar,
} as const;

function getApiFilters(filters: DadosLojaFormList) {
  const { ...apiFilters } = filters;
  return apiFilters;
}

export function DadosLojaList() {
  const { permissions } = useRolePermissions(componentRoles);

  const navigate = useNavigate();
  useDispatchRouteChangeEvent({ data: { title: "Estabelecimentos CNPJ" } });
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const pageSize = 50;

  const { control, handleSubmit, reset } = useForm<DadosLojaFormList>({
    defaultValues: DadosLojaFormDefaultList,
  });
  const [filters, setFilters] = useState<DadosLojaFormList>(
    DadosLojaFormDefaultList
  );
  const handleEdit = (dadosLojaFilterForm: DadosLojaFormList) => {
    navigate(`/dadosloja/edit`, {
      state: { dadosLojaFilterForm },
    });
  };

  const estabelecimentoRef = useRef<AsyncAutocompleteRef>(null);
  const ufRef = useRef<AsyncAutocompleteRef>(null);

  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters]);

  function calcularPaginacao<T>(
    rows: T[],
    hasNextPage: boolean,
    page: number,
    currentPage: number,
    pageSize: number,
    previousData: T[]
  ) {
    let newData = [...rows];

    if (page > currentPage) {
      newData = [...previousData, ...newData];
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

    return { newData, newCount };
  }

  async function handleGetData(page: number) {
    const newObject = {
      cnpj: filters.cnpj,
      estabelecimentoId: filters.estabelecimento?.value || "",
      uf: filters.uf?.value || "",
    };

    setLoadingData(true);

    try {
      const response = await dadosLojaService.list({ 
        ...newObject, 
        pageNumber: page,
        pageSize: pageSize });
      const { data: rows, hasNextPage } = response;
      const { newData, newCount } = calcularPaginacao(
        rows,
        hasNextPage,
        page,
        currentPage,
        pageSize,
        data
      );

      setCurrentPage(page);
      setData(newData);
      setCount(newCount);
    } catch (e) {
      console.log("erro handleGetData", e);
    } finally {
      setLoadingData(false);
    }
  }

  function handleClear() {
    reset({ ...DadosLojaFormDefaultList });
    setFilters(DadosLojaFormDefaultList);
    setCount(0);
    setCurrentPage(1);
    estabelecimentoRef.current?.cleanInput();
    ufRef.current?.cleanInput();
  }

  function handleSearch(data: DadosLojaFormList) {
    setFilters(data);
  }

  const { data: ufs } = useQuery<SelectOptionType[]>({
    queryKey: ["ufs"],
    queryFn: () =>
      dadosLojaService.listUf().then((response) =>
        response.data.map((item) => ({
          label: item.ufId,
          value: item.ufId,
        }))
      ),
  });

  function fetchFiliais(query: string, page: number) {
    return dadosLojaService
      .listEstabelecimento({
        estabelecimentoId: query,
        estabelecimentoRazaoSocial: query,
        pageNumber: page,
      })
      .then((response) =>
        response?.data?.map((item: any) => ({
          label: `${item.estabelecimentoId} - ${item.estabelecimentoRazaoSocial}`,
          value: item.estabelecimentoId,
        }))
      );
  }

  function getTableColumns() {
    const columns: AgColDef<DadosLojaApiList>[] = [
      {
        field: "estabelecimentoId",
        headerName: "Estabelecimento",
        minWidth: 200,
        maxWidth: 200,
      },
      { field: "ufId", headerName: "Uf", minWidth: 100, maxWidth: 100 },
      { field: "cnpj", headerName: "Cnpj", minWidth: 160, maxWidth: 180 },
      {
        field: "estabelecimentoRazaoSocial",
        headerName: "Razao Social",
        minWidth: 150,
      },
      {
        field: "estabelecimentoId",
        headerName: "Actions",
        minWidth: 140,
        maxWidth: 140,
        cellRenderer: ({ data: row }): React.JSX.Element | null => {
            if (
            permissions.editar
            ) {
            return (
                <Stack direction="row" gap="4px">
                <IconButton onClick={() => handleEdit(row)}>
                    <PiPencilSimple />
                </IconButton>
                </Stack>
            );
            }
        
            return null;
        },
        },
    ];

    return columns;
  }
  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 12,
            md: 12,
            xs: 12,
          }}
        ></Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label="Estabelecimento"
            name="estabelecimento"
            fetchOptions={(query: string, page: number) =>
              fetchFiliais(query, page)
            }
            getOptionLabel={(opt: any) => opt.label}
            getOptionKey={(opt: any) => opt.value}
            paginated
            ref={estabelecimentoRef}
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
            label="Uf"
            name="uf"
            options={ufs}
            ref={ufRef}
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Cnpj" name="cnpj" />
        </Grid>
      </Grid>
    );
  }

  return (
    <Stack
      direction="column"
      flexGrow={1}
      flexBasis={0}
      gap={"14px"}
      height="100%"
    >
      <CardFilter
        title="Filtros"
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        singleFilter={renderAllFilters()}
      />

      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<DadosLojaApiList>
              columnDefs={getTableColumns()}
              rowData={data}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingData}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
              minHeight={height}
            />
          )}
        </AutoSizer>
      </Stack>
    </Stack>
  );
}
