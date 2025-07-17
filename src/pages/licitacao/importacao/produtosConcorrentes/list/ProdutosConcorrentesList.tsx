import { Stack } from "@mui/system";
import {
    useDialogConfirm,
    Button,
    CardFilter,
    InputControl,
    AutocompleteControl,
    SelectOptionType,
    AgTable,
    AgColDef,
    DialogConfirm
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useMemo } from "react";
import { ProdutoConcorrenteApiList, ProdutoConcorrenteDefaultFilters, ProdutoConcorrenteFilterForm } from "../../types/ProdutosConcorrenteTypes";
import importacaoService from "../../services/ImportacaoService";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from 'dayjs'
import { Link,useNavigate } from 'react-router';
import { PiPencilSimple } from 'react-icons/pi';
import { RiAddFill } from 'react-icons/ri';
import { MdDelete } from 'react-icons/md';
import { FaCircle } from 'react-icons/fa';


function getApiFilters(filters: ProdutoConcorrenteFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function ProdutosConcorrenteList() {
    const navigate = useNavigate();
    useDispatchRouteChangeEvent({ data: { title: "Importação - Produtos Concorrentes" } });    
    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;

    const { control, handleSubmit, reset } =
        useForm<ProdutoConcorrenteFilterForm>({
            defaultValues: ProdutoConcorrenteDefaultFilters,
        });
    const [productItems, setProductItems] = useState<ProdutoConcorrenteFilterForm[]>([]);
    const [filters, setFilters] =  useState<ProdutoConcorrenteFilterForm>(ProdutoConcorrenteDefaultFilters);
    const handleEdit = (produto: { id: string; descricao: string }) => {
          navigate(`/importacao-Produtos-Concorrentes/${produto.id}/edit`, {
          state: { id: produto.id, descricao: produto.descricao },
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
            const response = await importacaoService.listConcorrentesProdutos({ ...apiFilters });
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
        reset({ ...ProdutoConcorrenteDefaultFilters });
        setFilters(ProdutoConcorrenteDefaultFilters);
        setData([]);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: ProdutoConcorrenteFilterForm) {
        
        setFilters(data);        
    }

    const dialog = useDialogConfirm<{ index: number }>();

    async function handleOnConfirmDelete(id) {       
        setProductItems((prev) =>
            prev.filter((item) => item.id !== id)            
        );
        const response = await importacaoService.deleteConcorrentesProdutos(id);
        dialog.handleClose();
        const apiFilters = getApiFilters(filters);
        handleSearch(apiFilters);
    }
    

    const renderedDialogConfirmDelete = useMemo(() => {
        const description = 'Você tem certeza de que deseja excluir o item?';
        return (
            <DialogConfirm
                open={dialog.open}
                title='Excluir'
                description={description}
                buttonCancelText='Não'
                buttonConfirmText='Sim'
                buttonConfirmVariant='contained'
                onCancel={dialog.handleClose}
                onConfirm={() => handleOnConfirmDelete(dialog.data?.index)}
                maxWidth='xs'
            />
        );
    }, [dialog.open, handleOnConfirmDelete]);

    function handleRemoveItem(index: number) {
        dialog.handleOpen({
            index,
        });
    }
   

    function getTableColumns() {
        const columns: AgColDef<ProdutoConcorrenteApiList>[] = [
            { field: "id", headerName: "id", minWidth: 150 },
            { field: "descricao", headerName: "Descrição", minWidth: 220 },
            {
              field: 'id',
              headerName: 'Actions',
              minWidth: 100,
              cellRenderer: ({ data: row }): React.JSX.Element => (
                                 <Stack direction='row' gap='4px'>                                
                                    <IconButton onClick={() => handleEdit(row)}>
                                        <PiPencilSimple />
                                    </IconButton>                                
                      <IconButton onClick={() => handleRemoveItem(row.id)}>
                          <MdDelete />
                      </IconButton>
                                </Stack>
        ),
      },
      

        ];

        return columns;
    }

    function renderHeaderButtons() {
        return (
            <>           
                <Link to='/importacao-Produtos-Concorrentes/novo'>
                    <Button variant='contained' color='primary' startIcon={<RiAddFill />}>
                        Novo
                    </Button>
                </Link>
            </>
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
                        label="Produto Concorrente"
                        name="descricao"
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
                headerButtons={renderHeaderButtons()}
            />

            <Stack flexGrow={1}>
                <AutoSizer>
                    {({ height, width }) => (
                        <AgTable<ProdutoConcorrenteApiList>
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
                {renderedDialogConfirmDelete}
            </Stack>


        </Stack>
    );
}
