import { Stack } from "@mui/system";
import {
    useDialogConfirm,
    Button,
    CardFilter,
    InputControl,
    AgTable,
    AgColDef,
    DialogConfirm,
    AutocompleteControl,
    SelectOptionType
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useMemo } from "react";
import { DadosLojaApiList, DadosLojaDefaultFilters, DadosLojaFilterForm} from "../types/DadosLojaTypes";
import dadosLojaService from "../services/DadosLojaService";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from 'dayjs'
import { Link,useNavigate } from 'react-router';
import { PiPencilSimple } from 'react-icons/pi';

function getApiFilters(filters: DadosLojaFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function DadosLojaList() {
    const navigate = useNavigate();
    useDispatchRouteChangeEvent({ data: { title: "Estabelecimentos CNPJ" } });    
    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;

    const { control, handleSubmit, reset } =
        useForm<DadosLojaFilterForm>({
            defaultValues: DadosLojaDefaultFilters,
        });
    const [productItems, setProductItems] = useState<DadosLojaFilterForm[]>([]);
    const [filters, setFilters] = useState<DadosLojaFilterForm>(DadosLojaDefaultFilters);        
    const handleEdit = (dadosLojaFilterForm: DadosLojaFilterForm) => {        
        navigate(`/dadosloja/edit`, {
            state: { dadosLojaFilterForm },
        });
    };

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
            const response = await dadosLojaService.list({ ...apiFilters });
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
        reset({ ...DadosLojaDefaultFilters });
        setFilters(DadosLojaDefaultFilters);
        setData([]);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: DadosLojaFilterForm) {
        
        if (data.estabelecimento && data.estabelecimento.value !== null && data.estabelecimento.value !== undefined) {
            data.estabelecimentoId = data.estabelecimento.value.toString();
        }

        if (data.ufIdFilter && data.ufIdFilter.value !== null && data.ufIdFilter.value !== undefined) {
            data.uf = data.ufIdFilter.value.toString();
        }
        setFilters(data);        
    }    

    const { data: ufs } = useQuery<SelectOptionType[]>({
        queryKey: ["ufs"],
        queryFn: () =>
            dadosLojaService.listUf().then((response) =>
                response.data.map((item) => ({
                    label: item.ufId,      
                    value: item.ufId
                }))
            ),
    });

    const { data: lojas } = useQuery<SelectOptionType[]>({
        queryKey: ["lojas"],
        queryFn: () =>
            dadosLojaService.listEstabelecimento().then((response) =>
                response.data.map((item) => ({
                    label: item.estabelecimentoId,
                    value: item.estabelecimentoId
                }))
            ),
    });


    function getTableColumns() {
        const columns: AgColDef<DadosLojaApiList>[] = [
            { field: "estabelecimentoId", headerName: "Estabelecimento", minWidth:200, maxWidth:200 },
            { field: "ufId", headerName: "Uf", minWidth: 100, maxWidth: 100 },
            { field: "cnpj", headerName: "Cnpj", minWidth: 160,maxWidth:180 },
            { field: "estabelecimentoRazaoSocial", headerName: "Razao Social", minWidth: 150 },
            {
              field: 'estabelecimentoId',
              headerName: 'Actions',
              minWidth: 140,
              maxWidth:140,
              cellRenderer: ({ data: row }): React.JSX.Element => (
                                 <Stack direction='row' gap='4px'>                                
                                    <IconButton onClick={() => handleEdit(row)}>
                                        <PiPencilSimple />
                                    </IconButton>
                                </Stack>
        ),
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
                >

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
                        label="Estabelecimento"
                        name="estabelecimento"
                        options={lojas}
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
                        name="ufIdFilter"
                        options={ufs}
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
                        label="Cnpj"
                        name="cnpj"
                    />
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
                        />
                    )}
                </AutoSizer>                
            </Stack>
        </Stack>
    );
}
