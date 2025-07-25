import { Stack } from "@mui/system";
import {
    AgColDef,
    AgTable,
    Button,
    Card,
    Input,
    InputControl,
    Select,
    SelectOptionType,
    SubHeader,
    formatCurrency,
    useDialogConfirm,
    DialogConfirm
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Container, Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState, useMemo, useRef } from "react";
import { DadosLojaApiList, DadosLojaDefaultFilters, DadosLojaFilterForm } from "../types/DadosLojaTypes";
import dadosLojaService from "../services/DadosLojaService";
import AutoSizer from "react-virtualized-auto-sizer";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams, useLocation } from 'react-router';
import { RouterLink } from '@/components';
import { Box, height } from '@mui/system';
import { MdDelete } from 'react-icons/md';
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

    useDispatchRouteChangeEvent({ data: { title: "Estabelecimentos CNPJ" } });
    
    const navigate = useNavigate();
    const DadosLojaSchema = z.object({
        id: z.number().optional(),
        ufId: z.string().optional(),
        usuario: z.string().optional(),
        cnpj: z.string().optional(),
        estabelecimentoId: z.string().optional(),        
        estabelecimentoRazaoSocial: z.string().optional(),
        dadosBancarios: z.string().min(1, "Descrição é obrigatória").max(120),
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
    
    useDispatchRouteChangeEvent({ data: { title: 'Dados Bancário ' } });    

    const onSubmit = (data: any) => {        
        data.usuario = '9467';
        if (!data?.id) {            
            const payload = {               
                dadosBancarios: data.dadosBancarios,
                usuario: data.usuario,
                estabelecimentoId: data.estabelecimentoId
            };
            dadosLojaService.createDadosBancario(payload)
                .then((response) => {
                    toast.success('Salvo com sucesso!'); 
                    const apiFilters = getApiFilters(filters);
                    handleSearch(apiFilters);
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
            dadosLojaService.update(data)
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
            const response = await dadosLojaService.listDadosBancario({ ...dadosLojaFilterForm });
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



    function handleSearch(data: DadosLojaFilterForm) {

        setFilters(data);
    }

    const dialog1 = useDialogConfirm<{ data: any }>();
    const dialog2 = useDialogConfirm<{ data: any }>();

    async function handleOnConfirmDelete(obj) {
        setProductItems((prev) =>
            prev.filter((item) => item.id !== obj.data.id)
        );

        obj.data.usuario = '9467';
        const payload = {
            id: obj.data.id,
            usuario: obj.data.usuario
        };        

        const response = await dadosLojaService.delete(payload);
        dialog1.handleClose();
        const apiFilters = getApiFilters(filters);
        handleSearch(apiFilters);
    }
    const editPendingRef = useRef<{
        rowData: any;
        field: string;
        oldValue: any;
        newValue: any;
        api: any;
    } | null>(null);
    const handleCellEditStop = (event: any) => {
        const oldValue = event.oldValue;
        const newValue = event.newValue;

        if (oldValue === newValue) return;

        // Salva os dados temporariamente no ref
        editPendingRef.current = {
            rowData: event.data,
            field: event.colDef.field,
            oldValue,
            newValue,
            api: event.api,
        };

        // Usa seu dialog padrão com apenas { index }
        dialog2.handleOpen({ data: event.data });
    };

    async function handleOnConfirmEdit(obj: any) {
        const edit = editPendingRef.current;
        if (!edit) return;      

        obj.data.usuario = '9467';
        const payload = {
            id: obj.data.id,
            dadosBancarios: obj.data.dadosBancarios,
            usuario: obj.data.usuario,
            estabelecimentoId: obj.data.estabelecimentoId
        };

        onSubmit(payload);
        editPendingRef.current = null;
        dialog2.handleClose();
    }

    function handleCancelEdit() {
        const edit = editPendingRef.current;

        if (edit) {
            // Reverte valor na grid
            edit.rowData[edit.field] = edit.oldValue;
            edit.api.applyTransaction({ update: [edit.rowData] });
            editPendingRef.current = null;
        }

        dialog2.handleClose();
    }
    const renderedDialogConfirmEdit = useMemo(() => {
        const description = 'Você confirma a alteração do campo?';
        return (
            <DialogConfirm
                open={dialog2.open}
                title='Confirmar Alteração'
                description={description}
                buttonCancelText='Cancelar'
                buttonConfirmText='Confirmar'
                buttonConfirmVariant='contained'
                onCancel={handleCancelEdit}
                onConfirm={() => handleOnConfirmEdit(dialog2.data)}
                maxWidth='xs'
            />
        );
    }, [dialog2.open]);

    const renderedDialogConfirmDelete = useMemo(() => {
        const description = 'Você tem certeza de que deseja excluir o item?';
        return (
            <DialogConfirm
                open={dialog1.open}
                title='Excluir'
                description={description}
                buttonCancelText='Não'
                buttonConfirmText='Sim'
                buttonConfirmVariant='contained'
                onCancel={dialog1.handleClose}
                onConfirm={() => handleOnConfirmDelete(dialog1.data)}
                maxWidth='xs'
            />
        );
    }, [dialog1.open, handleOnConfirmDelete]);

    function handleRemoveItem(data: any) {
        dialog1.handleOpen({
            data,
        });
    }

    
    function getTableColumns() {
        const columns: AgColDef<DadosLojaApiList>[] = [
            { field: "id", headerName: "Codigo", minWidth: 140 },
            { field: "estabelecimentoId", headerName: "Estabelecimento", minWidth: 140 },
            { field: "dadosBancarios", headerName: "Conta", minWidth:200,editable:true,},
            {
                field: 'estabelecimentoId',
                headerName: 'Actions',
                minWidth: 100,
                cellRenderer: (params) => {
                    const {data } = params;
                    return (
                        <Stack direction="row" gap="4px">
                            <IconButton onClick={() => handleRemoveItem(data)}>
                                <MdDelete />
                            </IconButton>
                        </Stack>
                    );
                },
            }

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


                                <Grid
                                    size={{
                                        lg: 4,
                                        md: 4,
                                        xs: 12,
                                    }}
                                >
                                    <InputControl
                                        control={control}
                                        label='Conta'
                                        name='dadosBancarios'
                                        inputProps={{ maxLength: 120 }}                                        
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
                    height="75%"                   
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
                                    singleClickEdit={true}
                                    suppressClickEdit={false}
                                    stopEditingWhenCellsLoseFocus={true}
                                    onCellEditingStopped={handleCellEditStop}
                                />
                            )}
                        </AutoSizer>
                    {renderedDialogConfirmDelete}
                    {renderedDialogConfirmEdit}
                    </Stack>                
                </Stack>
           
        </React.Fragment>




    );

}
