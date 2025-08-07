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
import { LogEmpenhoApiList, LogEmpenhoApiListGrade, LogEmpenhoDefaultFilters, LogEmpenhoFilterForm } from "../../types/LogEmpenhoTypes";
import LogEmpennhoService from "../../services/RelatorioService";
import AutoSizer from "react-virtualized-auto-sizer";
import FilialService from '../../services/FilialService'
import dayjs from 'dayjs'

function getApiFilters(filters: LogEmpenhoFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function LogEmpenhoList() {
    useDispatchRouteChangeEvent({ data: { title: "Log Empenho" } });

    const [dataPesquisaGrade, setDataPesquisaGrade] = useState([]);
    const [dataPesquisa, setDataPesquisa] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;

    const { control, handleSubmit, reset } =
        useForm<LogEmpenhoFilterForm>({
            defaultValues: LogEmpenhoDefaultFilters,
        });

    const [filters, setFilters] = useState<LogEmpenhoFilterForm>(LogEmpenhoDefaultFilters);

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

    const { data: status } = useQuery<SelectOptionType[]>({
        queryKey: ["status"],
        queryFn: () =>
            LogEmpennhoService.listStatusEmpenho().then((data) =>
                data.map((item) => {
                    return {
                        label: item.empenhoStatusId,
                        value: item.empenhoStatusId,
                    };
                })
            ),
    });

    useEffect(() => {
        handleGetData(1);
        handleGetGradeData(1);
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
            apiFilters.pageNumber = page;
            apiFilters.pageSize = pageSize;
            const response = await LogEmpennhoService.listLog({ ...apiFilters });
            const { data: rows, hasNextPage } = response;

            const { newData, newCount } = calcularPaginacao(
                rows,
                hasNextPage,
                page,
                currentPage,
                pageSize,
                dataPesquisa
            );

            setCurrentPage(page);
            setDataPesquisa(newData);
            setCount(newCount);
        } catch (e) {
            console.log("erro handleGetData", e);
        } finally {
            setLoadingData(false);
        }
    }


    async function handleGetGradeData(page: number) {
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            const response = await LogEmpennhoService.listLogGrade({ ...apiFilters });
            const { data: rows, hasNextPage } = response;

            const { newData, newCount } = calcularPaginacao(
                rows,
                hasNextPage,
                page,
                currentPage,
                pageSize,
                dataPesquisaGrade
            );

            setCurrentPage(page);
            setDataPesquisaGrade(newData);
            setCount(newCount);
        } catch (e) {
            console.log("erro handleGetData", e);
        } finally {
            setLoadingData(false);
        }
    }

    function handleClear() {
        reset({ ...LogEmpenhoDefaultFilters });
        setFilters(LogEmpenhoDefaultFilters);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: LogEmpenhoFilterForm) {

        if (data.estabelecimento && data.estabelecimento.value !== null && data.estabelecimento.value !== undefined) {
            data.estabelecimentoEmpenho = data.estabelecimento.value.toString();
        }
        setFilters(data);
    }

    async function handleDownloadExcelFilter() {
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            await LogEmpennhoService.downloadExcel({ exportarComo: "Excel", ...apiFilters });
        } catch (e) {
            console.log("erro handleGetData", e);
        }
    }

    function getTableColumns() {
        const columns: AgColDef<LogEmpenhoApiList>[] = [
            { field: "contratoLicitacaoId", headerName: "Contrato/Licitação", minWidth: 150 },
            { field: "empenhoCodigoId", headerName: "Empenho/Documento", minWidth: 220 },
            { field: "clienteCNPJFaturamento", headerName: "CNPJ", minWidth: 220 },
            { field: "clienteRazaoSocialFaturamento", headerName: "Razão Social", minWidth: 220 },
            { field: "empenhoStatusId", headerName: "Status", minWidth: 220 },
            { field: "empenhoDataAlteracao", headerName: "Data da Alteração", minWidth: 150 },
            { field: "usuarioIdAlteracao", headerName: "Usuário de Alteração", minWidth: 150 }

        ];

        return columns;
    }

    function getTableColumnsGrade() {
        const columns: AgColDef<LogEmpenhoApiListGrade>[] = [
            { field: "empenhoCodigoId", headerName: "Código do Empenho", minWidth: 170, maxWidth: 170 },
            { field: "itemId", headerName: "Id Item", minWidth: 130, maxWidth: 130 },
            { field: "itemDescricao", headerName: "Descrição", minWidth: 250 },
            { field: "empenhoStatusId", headerName: "Empenho Status", minWidth: 170, maxWidth: 170 },
            { field: "dataAlteracao", headerName: "Data", minWidth: 170, maxWidth: 170 },
            { field: "empenhoItemQtd", headerName: "Qtd de Itens", minWidth: 170, maxWidth: 170 },
            { field: "empenhoItemQtdeValor", headerName: "Valor do Item", minWidth: 160, maxWidth: 160 },
            { field: "clienteEndereco", headerName: "Endereço", minWidth: 150 },
            { field: "usuarioIdAlteracao", headerName: "Usuário de Alteração", minWidth: 180, maxWidth: 180}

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
                        label="Contrato"
                        name="contratoEmpenhoId"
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
                        label="Empenho"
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
                        label="CNPJ"
                        name="clienteCNPJEmpenho"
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
                        label="Contrato"
                        name="contratoEmpenhoId"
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
                        label="Empenho"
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
                        label="CNPJ"
                        name="clienteCNPJEmpenho"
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
                        label="OC"
                        name="ordemCompraEmpenho"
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
                        label="Status"
                        name="statusEmpenho"
                        options={status}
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
            gap={2}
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
            <Stack height="100%"gap={2} flexGrow={1}  flexBasis={0}>
                <Stack flexGrow={1}>
                    <AutoSizer>
                        {({ height, width }) => (
                            <AgTable<LogEmpenhoApiList>
                                columnDefs={getTableColumns()}
                                rowData={dataPesquisa}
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
                <Stack flexGrow={1}>
                    <AutoSizer>
                        {({ height, width }) => (
                            <AgTable<LogEmpenhoApiListGrade>
                                columnDefs={getTableColumnsGrade()}
                                rowData={dataPesquisaGrade}
                                totalCount={count}
                                paginationType="infinite"
                                onGetData={handleGetGradeData}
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
        </Stack>
    );
}
