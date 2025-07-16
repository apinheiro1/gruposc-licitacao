import { Stack } from "@mui/system";
import {
    Button,
    CardFilter,
    InputControl,
    AutocompleteControl,
    SelectOptionType,
    AgTable,
    AgColDef,
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { OrdemCompraApiList, OrdemCompraDefaultFilters, OrdemCompraFilterForm } from "../../types/OrdemCompraTypes";
import OrdemCompraService from "../../services/RelatorioService";
import AutoSizer from "react-virtualized-auto-sizer";
import FilialService from '../../services/FilialService'
import dayjs from 'dayjs'



function getApiFilters(filters: OrdemCompraFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function OrdemCompraList() {
    useDispatchRouteChangeEvent({ data: { title: "Consulta OC Geradas" } });

    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;

    const { control, handleSubmit, reset } =
        useForm<OrdemCompraFilterForm>({
            defaultValues: OrdemCompraDefaultFilters,
        });

    const [filters, setFilters] =  useState<OrdemCompraFilterForm>(OrdemCompraDefaultFilters);

    const { data: filiais } = useQuery<SelectOptionType[]>({
        queryKey: ["filiais"],
        queryFn: () =>
            FilialService.list().then((data) =>
                data.map((item) => {
                    const id = String(item.estabelecimentoId).padStart(2, "0");
                    return {
                        label: `${id} - ${item.estabelecimentoRazaoSocial}`,
                        value: item.estabelecimentoId,
                    };
                })
            ),
    });


    useEffect(() => {
        handleGetData(1);
        setData([]);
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
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            const response = await OrdemCompraService.list({ ...apiFilters });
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
        reset({ ...OrdemCompraDefaultFilters });
        setFilters(OrdemCompraDefaultFilters);
        setData([]);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: OrdemCompraFilterForm) {

        if (data.estabelecimento && data.estabelecimento.value !== null && data.estabelecimento.value !== undefined) {
            data.estabelecimentoId = data.estabelecimento.value.toString();
        }
        setFilters(data);
    }

    async function handleDownloadExcelFilter() {
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            await OrdemCompraService.downloadExcel({ exportarComo: "Excel", ...apiFilters });
        } catch (e) {
            console.log("erro handleGetData", e);
        }
    }

    function getTableColumns() {
        const columns: AgColDef<OrdemCompraApiList>[] = [
            { field: "id", headerName: "Código do Item", minWidth: 150 },
            { field: "nomeArquivo", headerName: "Arquivo", minWidth: 220 },
            { field: "empenhoId", headerName: "Empenho Documento", minWidth: 220 },
            { field: "contratoId", headerName: "Contrato", minWidth: 220 },
            { field: "estabelecimentoId", headerName: "Cd", minWidth: 220 },
            { field: "tipoPedido", headerName: "Tipo Pedido", minWidth: 150 },
            { field: "clienteCNPJ", headerName: "CNPJ", minWidth: 150 },
            { field: "clienteRazaoSocial", headerName: "Razão Social", minWidth: 220 },
            { field: "clienteCNPJFAT", headerName: "Cliente Id Fat.", minWidth: 150 },
            { field: "clienteCNPJFAT", headerName: "CNPJ Fat.", minWidth: 150 },
            { field: "clienteRazaoSocialFAT", headerName: "Razão Social Fat.", minWidth: 350 },
            { field: "usuarioIdLog", headerName: "Usuário Alteração.", minWidth: 220 },
            { field: "tipoTransacao", headerName: "Tipo" },
            {
                field: "dataLog", headerName: "Data", minWidth: 150,
                cellRenderer: ({ data: row }) =>
                    dayjs(row.dataLog).format("DD/MM/YYYY"),
            }

        ];

        return columns;
    }

    function renderSingleFilter() {
        return (
            <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
                <Grid
                    size={{
                        lg: 12,
                        md: 12,
                        xs: 12,
                    }}
                >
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
                        label="Data da OC de"
                        name="dataLogDe"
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
                    <InputControl
                        control={control}
                        label="Até"
                        name="dataLogAte"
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
                    <InputControl
                        control={control}
                        label="Contrato"
                        name="contratoId"
                    />
                </Grid>
            </Grid>
        );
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
                >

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
                        label="Data da OC de"
                        name="dataLogDe"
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
                    <InputControl
                        control={control}
                        label="Até"
                        name="dataLogAte"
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
                    <InputControl
                        control={control}
                        label="Contrato"
                        name="contratoId"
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
                        label="Empenho/documento"
                        name="empenhoId"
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
                        label="Cliente"
                        name="clienteId"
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
                        label="CD"
                        name="estabelecimento"
                        options={filiais}
                    />
                </Grid>

            </Grid>
        );
    }

    function renderHeaderButtons() {
        return (
            <>
                <Button
                    onClick={() => { handleDownloadExcelFilter() }}
                    variant="contained"
                    color="secondary"
                    startIcon={<PiDownloadSimple />}
                >
                    Exportar
                </Button>
            </>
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
                headerButtons={renderHeaderButtons()}
                allFilters={renderAllFilters()}
                singleFilter={renderSingleFilter()}
            />

            <Stack flexGrow={1}>
                <AutoSizer>
                    {({ height, width }) => (
                        <AgTable<OrdemCompraApiList>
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
                        />
                    )}
                </AutoSizer>

            </Stack>


        </Stack>
    );
}
