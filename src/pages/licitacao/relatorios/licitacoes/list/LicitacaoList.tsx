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
import {  LicitacaoApiList,  LicitacaoDefaultFilters,  LicitacaoFilterForm } from "../../types/LicitacaoTypes";
import RelatorioService from "../../services/RelatorioService";
import AutoSizer from "react-virtualized-auto-sizer";
import FilialService from '../../services/FilialService'
import FabricanteService from "../../services/FabricanteService";
import ModalidadeService from '../../services/ModalidadeService';
import dayjs from 'dayjs'



function getApiFilters(filters: LicitacaoFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function LicitacaoList() {
    useDispatchRouteChangeEvent({ data: { title: "Relatório de Licitações" } });

    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;

    const { control, handleSubmit, reset } =
        useForm<LicitacaoFilterForm>({
            defaultValues: LicitacaoDefaultFilters,
        });

    const [filters, setFilters] =  useState<LicitacaoFilterForm>(LicitacaoDefaultFilters);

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

    const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ["fabricantes"],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item, index) => ({
          label: item.fabricanteNome,
          value: index,
        }))
      ),
  });

 
  const { data: modalidades } = useQuery<SelectOptionType[]>({
    queryKey: ['modalidades'],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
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
            apiFilters.pageNumber = page;
            apiFilters.pageSize = pageSize;
            const response = await RelatorioService.listRelLicitacoes({ ...apiFilters });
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
        reset({ ...LicitacaoDefaultFilters });
        setFilters(LicitacaoDefaultFilters);
        setData([]);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: LicitacaoFilterForm) {

        if (data.estabelecimento && data.estabelecimento.value !== null && data.estabelecimento.value !== undefined) {
            data.estabelecimentoId = data.estabelecimento.value.toString();
        }
        
        if (data.fabricante && data.fabricante.value !== null && data.fabricante.value !== undefined) {
            data.fabricanteId = data.fabricante.value.toString();
        }

                
        if (data.modalidade && data.modalidade.value !== null && data.modalidade.value !== undefined) {
            data.modalidadeId = data.modalidade.value.toString();
        }

        setFilters(data);        
    }

    async function handleDownloadExcelFilter() {
        const apiFilters = getApiFilters(filters);
        setLoadingData(true);

        try {
            await RelatorioService.downloadExcelRelLicitacoes({ exportarComo: "Excel", ...apiFilters });
        } catch (e) {
            console.log("erro handleGetData", e);
        }
    }

    function getTableColumns() {
        const columns: AgColDef<LicitacaoApiList>[] = [
        { field: "contratoLicitacaoId", headerName: "ID do Contrato", minWidth: 150 },
        { field: "clienteCNPJ", headerName: "CNPJ", minWidth: 150 },
        { field: "clienteIdERP", headerName: "ID ERP Cliente", minWidth: 150 },
        { field: "clienteRazaoSocial", headerName: "Cliente", minWidth: 220 },
        { field: "estabelecimentoId", headerName: "CD", minWidth: 150 },
        { field: "ufId", headerName: "UF", minWidth: 100 },
        { field: "contratoLicitacaoProcesso", headerName: "Processo", minWidth: 180 },
        { field: "modalidadeLicitacaoDescricao", headerName: "Modalidade", minWidth: 200 },
        {
            field: "contratoLicitacaoData", headerName: "Data Lanc. Contrato", minWidth: 150,
            cellRenderer: ({ data: row }) => dayjs(row.contratoLicitacaoData).format("DD/MM/YYYY")
        },
        {
            field: "contratoLicitacaoDataEmissao", headerName: "Data do Contrato", minWidth: 150,
            cellRenderer: ({ data: row }) => dayjs(row.contratoLicitacaoDataEmissao).format("DD/MM/YYYY")
        },
        {
            field: "contratoLicitacaoVigencia", headerName: "Vigência do Contrato", minWidth: 150,
            cellRenderer: ({ data: row }) => dayjs(row.contratoLicitacaoVigencia).format("DD/MM/YYYY")
        },
        { field: "itemId", headerName: "Item", minWidth: 150 },
        { field: "itemDescricao", headerName: "Descrição", minWidth: 220 },                                    
        { field: "fabricanteNome", headerName: "Fabricante", minWidth: 150 },
        { field: "itemQuantidade", headerName: "QTD", minWidth: 120 },
        { field: "itemValorNegociado", headerName: "Valor", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },
        { field: "valorTotal", headerName: "Total", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },        
        { field: "itemPrecoFabrica", headerName: "Preço de Fábrica", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },                        
        { field: "itemValorDesconto", headerName: "Desconto do Item", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },
        { field: "itemValorDescontoCAP", headerName: "Desconto CAP", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },        
        { field: "precoCompra", headerName: "Preço de Compra", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },
        { field: "qtdFaturada", headerName: "Faturados", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },        
        { field: "saldo", headerName: "Saldo", minWidth: 150, valueFormatter: ({ value }) => value?.toFixed(2) },                  
        { field: "contratoLicitacaoPrazo", headerName: "Prazo de Entrega", minWidth: 150 },
        { field: "contratoLicitacaoValidade", headerName: "Validade", minWidth: 150 },        
        { field: "itemControlado", headerName: "Controlado", minWidth: 150, cellRenderer: ({ value }) => value ? 'Sim' : 'Não' },        
        { field: "tipoProdutoDescricao", headerName: "Tipo", minWidth: 180 },      
        { field: "representanteNome", headerName: "Representante", minWidth: 150 },
        { field: "contratoLicitacaoObservacoes", headerName: "Observações", minWidth: 200 }, 
        { field: "acaoJudicial", headerName: "Ação Judicial", minWidth: 150, cellRenderer: ({ value }) => value ? 'Sim' : 'Não' },        
        { field: "contratoStatusId", headerName: "Status do Contrato", minWidth: 150 },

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
                        lg: 3,
                        md: 3,
                        xs: 12,
                    }}
                >

                    <InputControl
                        control={control}
                        label="Cliente de"
                        name="clienteIdDe"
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
                        label="até"
                        name="clienteIdAte"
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
                        name="modalidade"
                        options={modalidades}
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
                        lg: 3,
                        md: 3,
                        xs: 12,
                    }}
                >

                    <InputControl
                        control={control}
                        label="Cliente de"
                        name="clienteIdDe"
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
                        label="até"
                        name="clienteIdAte"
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
                        name="modalidade"
                        options={modalidades}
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
                        label="Item de"
                        name="itemIdDe"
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
                        label="até"
                        name="itemIdAte"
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

                 <Grid
                    size={{
                        lg: 3,
                        md: 3,
                        xs: 12,
                    }}
                >
                    <InputControl
                        control={control}
                        label="Vigência de"
                        name="vigenciaDe"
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
                        label="até"
                        name="vigenciaAte"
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
                    <AutocompleteControl
                        control={control}
                        label="Fabricante"
                        name="fabricante"
                        options={fabricantes}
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
                        label="Representante"
                        name="representanteNome"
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
                        <AgTable<LicitacaoApiList>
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
