import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent"
import { Grid2 as Grid, IconButton } from "@mui/material"
import { Stack } from "@mui/system"
import {
    AgColDef,
    AgTable,
    Button,
    Card,
    CardFilter,
    DialogConfirm,
    InputControl,
    useDialogConfirm
} from "gruposc-ui"
import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { MdDelete } from 'react-icons/md'
import { PiPencilSimple } from 'react-icons/pi'
import { RiAddFill } from 'react-icons/ri'
import { Link, useNavigate } from 'react-router'
import AutoSizer from "react-virtualized-auto-sizer"
import { UploadArquivoItensConcorrentes } from '../../componente/UploadArquivoItensConcorrentes'
import importacaoService from "../../services/ImportacaoService"
import { ConcorrenteApiList, ConcorrenteDefaultFilters, ConcorrenteFilterForm } from "../../types/ConcorrenteTypes"
const VIEW_FILTRO = 0;
const VIEW_UPLOAD = 1;


function getApiFilters(filters: ConcorrenteFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}

export function ConcorrenteList() {
    const navigate = useNavigate();
    useDispatchRouteChangeEvent({ data: { title: "Importação - Concorrentes" } });
    const pageSize = 50;
    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const [view, setView] = useState<number>(VIEW_FILTRO);

    const { control, handleSubmit, reset } =
        useForm<ConcorrenteFilterForm>({
            defaultValues: ConcorrenteDefaultFilters,
        });
    const [productItems, setProductItems] = useState<ConcorrenteFilterForm[]>([]);
    const [filters, setFilters] = useState<ConcorrenteFilterForm>(ConcorrenteDefaultFilters);
    const handleEdit = (concorrenteFilterForm: ConcorrenteFilterForm) => {
        navigate(`/importacao-Concorrentes/edit`, {
            state: { concorrenteFilterForm },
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
            apiFilters.pageNumber = page;
            apiFilters.pageSize = pageSize;
            const response = await importacaoService.listConcorrentes({ ...apiFilters });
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
        reset({ ...ConcorrenteDefaultFilters });
        setFilters(ConcorrenteDefaultFilters);
        setData([]);
        setCount(0);
        setCurrentPage(1);
    }

    function handleSearch(data: ConcorrenteFilterForm) {

        setFilters(data);
    }

    const dialog = useDialogConfirm<{ index: number }>();

    async function handleOnConfirmDelete(id) {
        setProductItems((prev) =>
            prev.filter((item) => item.id !== id)
        );
        const response = await importacaoService.deleteConcorrentes(id);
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
        const columns: AgColDef<ConcorrenteApiList>[] = [
            { field: "id", headerName: "Código", minWidth: 120, maxWidth: 120 },
            { field: "descricao", headerName: "Descrição" },
            {
                field: 'id',
                headerName: 'Actions',
                minWidth: 140, maxWidth: 140,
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
                <Link to='/importacao-Concorrentes/novo'>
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
                        label="Concorrente"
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
            <Card>
                <Stack
                    direction='row'
                    justifyContent='end'
                    alignItems='center'
                    flexWrap='wrap'
                    gap={1}
                    width='100%'
                >
                    {view === VIEW_FILTRO && (
                        <Button
                            variant='outlined'
                            color='primary'
                            onClick={() => setView(VIEW_UPLOAD)}
                        >
                            Envio de Arquivo
                        </Button>
                    )}
                    <Button
                        variant='outlined'
                        color='primary'
                        onClick={() => setView(VIEW_FILTRO)}
                    >
                        Visualizar Dados
                    </Button>
                </Stack>
            </Card>

            {view === VIEW_FILTRO && (
                <Stack
                    direction="column"
                    flexGrow={1}
                    minHeight={0}
                    gap={'14px'}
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
                                <AgTable<ConcorrenteApiList>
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
                        {renderedDialogConfirmDelete}
                    </Stack>
                </Stack>
            )}
            {view === VIEW_UPLOAD && <UploadArquivoItensConcorrentes />}
        </Stack>
    );
}
