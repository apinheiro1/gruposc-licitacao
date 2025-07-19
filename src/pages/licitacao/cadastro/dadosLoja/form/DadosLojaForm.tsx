import { Stack } from "@mui/system";
import {
    AgColDef,
    AgTable,
    AsyncAutocompleteControl,
    AutocompleteControl,
    Button,
    Card,
    Input,
    InputControl,
    Select,
    SelectOptionType,
    SubHeader,
    formatCurrency,
    useDialogConfirm,
    DialogConfirm,
    InputNumberControl,
    InputNumber,
    CardFilter
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Container, Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState, useMemo } from "react";
import { DadosLojaApiList, DadosLojaDefaultFilters, DadosLojaFilterForm } from "../types/DadosLojaTypes";
import importacaoService from "../services/DadosLojaService";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from 'dayjs'
import { Link } from 'react-router';
import { PiPencilSimple } from 'react-icons/pi';
import { RiAddFill } from 'react-icons/ri';
import { FaCircle } from 'react-icons/fa';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams, useLocation } from 'react-router';
import { RouterLink } from '@/components';
import { Box, height } from '@mui/system';
import { MdCheck, MdDelete } from 'react-icons/md';
import Typography from '@mui/material/Typography';
import { toast } from 'react-toastify';
import { z } from "zod";

function getApiFilters(filters: DadosLojaFilterForm) {
    const { ...apiFilters } = filters;
    return apiFilters;
}
export function DadosLojaForm() {

    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;
    const [productItems, setProductItems] = useState<DadosLojaFilterForm[]>([]);
    const [filters, setFilters] = useState<DadosLojaFilterForm>(DadosLojaDefaultFilters);
    const handleEdit = (dadosLojaFilterForm: DadosLojaFilterForm) => {
        //navigate(`/dadosloja/edit`, {
        //    state: { dadosLojaFilterForm },
        //});
    };

    useDispatchRouteChangeEvent({ data: { title: "Estabelecimentos CNPJ" } });
    const { pathname } = useLocation();
    const isEdit = Boolean(pathname.includes('/edit'));
    const navigate = useNavigate();
    const DadosLojaSchema = z.object({
        id: z.number().optional(),
        usuario: z.string().optional(),
        cnpj: z.string().optional(),
        estabelecimentoId: z.string().optional()
    });

    const location = useLocation();
    const dadosLojaFilterForm = location.state?.dadosLojaFilterForm as DadosLojaFilterForm;

    const { control, handleSubmit, reset, formState: { errors } } = useForm<DadosLojaFilterForm>({
        resolver: zodResolver(DadosLojaSchema),
        defaultValues: {
            ...DadosLojaDefaultFilters,
            ...dadosLojaFilterForm

        }
    });
    type DadosLojaFormData = z.infer<typeof DadosLojaSchema>;

    if (isEdit) {
        useDispatchRouteChangeEvent({ data: { title: 'Estabelecimentos CNPJ' } });
    } else {
        useDispatchRouteChangeEvent({ data: { title: 'Estabelecimentos CNPJ' } });
    }

    const onSubmit = (data: DadosLojaFormData) => {
        data.usuario = '9467';
        if (!isEdit) {
            importacaoService.createConcorrentesProdutos(data)
                .then((response) => {
                    toast.success('Salvo com sucesso!');
                    navigate(`/dadosloja`);
                })
                .catch((error) => {
                    const response = error?.response;
                    // Erro com array de mensagens
                    if (Array.isArray(response?.data?.errors)) {
                        const messages = response.data.errors.flatMap((item) => item.split(';'));

                        toast.error(() => (
                            <Stack>
                                {messages.map((msg, idx) => (
                                    <Typography key={idx} fontSize='0.8rem'>- {msg}</Typography>
                                ))}
                            </Stack>
                        ));
                    }
                    else if (response?.data?.error) {
                        toast.error(response.data.error);
                    }
                    // Erro genérico
                    else {
                        toast.error("Erro inesperado ao salvar o registro.");
                    }
                });
        }

        else {


            importacaoService.updateConcorrentesProdutos(data)
                .then((response) => {
                    toast.success('Salvo com sucesso!');

                })
                .catch((error) => {
                    const response = error?.response;

                    // Erro com array de mensagens
                    if (Array.isArray(response?.data?.errors)) {
                        const messages = response.data.errors.flatMap((item) => item.split(';'));

                        toast.error(() => (
                            <Stack>
                                {messages.map((msg, idx) => (
                                    <Typography key={idx} fontSize='0.8rem'>- {msg}</Typography>
                                ))}
                            </Stack>
                        ));
                    }
                    // Erro com mensagem única (ex: { error: "Descrição já cadastrada." })
                    else if (response?.data?.error) {
                        toast.error(response.data.error);
                    }
                    // Erro genérico
                    else {
                        toast.error("Erro inesperado ao salvar o registro.");
                    }
                });

        }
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
            const response = await importacaoService.listConcorrentesProdutos({ ...dadosLojaFilterForm });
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

        setFilters(data);
    }

    const dialog = useDialogConfirm<{ index: number }>();

    async function handleOnConfirmDelete(id) {
        setProductItems((prev) =>
            prev.filter((item) => item.estabelecimentoId !== id)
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
        const columns: AgColDef<DadosLojaApiList>[] = [
            { field: "estabelecimentoId", headerName: "Estabelecimento", minWidth: 200, maxWidth: 200 },
            { field: "ufId", headerName: "Uf", minWidth: 100, maxWidth: 100 },
            { field: "cnpj", headerName: "Cnpj", minWidth: 160, maxWidth: 180 },
            { field: "estabelecimentoRazaoSocial", headerName: "Razao Social", minWidth: 150 },
            {
                field: 'estabelecimentoId',
                headerName: 'Actions',
                minWidth: 140,
                maxWidth: 140,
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


    const renderActions = useMemo(() => {
        return (
            <>
                <Button
                    component={RouterLink}
                    href="/dadosloja"
                    variant="outlined"
                    color="primary"
                >
                    Cancelar
                </Button>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit(onSubmit)}
                >
                    Salvar
                </Button>
            </>
        );
    }, []);

    return (
        <React.Fragment>
            
            <Stack direction="column" flexGrow={1} gap={"14px"}>
                <Stack>
                    <Stack>
                        <SubHeader
                            actions={renderActions}
                            goToBackLabel="Voltar"
                            goToBackHref="/dadosloja"
                            routerLink={RouterLink}
                        />
                    </Stack>
                </Stack>
                <Stack>
                    <Card>
                        <Grid >
                            <Grid container columnSpacing={2} flexGrow={1} wrap='wrap'>

                                <Grid
                                    size={{
                                        lg: 4,
                                        md: 4,
                                        xs: 12,
                                    }}
                                >
                                    <InputControl
                                        control={control}
                                        label='Loja'
                                        name='estabelecimentoId'
                                        inputProps={{ maxLength: 50 }}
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
                                        label='uf'
                                        name='ufId'
                                        inputProps={{ maxLength: 50 }}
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
                                        label='Razao Social'
                                        name='estabelecimentoRazaoSocial'
                                        inputProps={{ maxLength: 50 }}
                                        disabled
                                    />
                                </Grid>




                            </Grid>
                        </Grid>
                    </Card>
                </Stack>
            </Stack>
            <Box height={20} />
                <Stack
                    direction="column"
                    flexGrow={1}
                    flexBasis={0}
                    gap={"14px"}
                    height="60%"                   
                >
                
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
                        {renderedDialogConfirmDelete}
                    </Stack>                
                </Stack>
           
        </React.Fragment>




    );

}
