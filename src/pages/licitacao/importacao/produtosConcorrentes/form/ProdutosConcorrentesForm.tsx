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
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import { Container, Chip, FormControlLabel, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState, useMemo } from "react";
import { ProdutoConcorrenteApiList, ProdutoConcorrenteDefaultFilters, ProdutoConcorrenteFilterForm } from "../../types/ProdutosConcorrenteTypes";
import importacaoService from "../../services/ImportacaoService";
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


export function ProdutosConcorrentesForm() {
    useDispatchRouteChangeEvent({ data: { title: "Importação - Produtos Concorrentes" } });
    const { pathname } = useLocation();
    const isEdit = Boolean(pathname.includes('/edit'));
    const navigate = useNavigate();
    const ProdutoConcorrenteSchema = z.object({
        descricao: z.string().min(1, "Descrição é obrigatória").max(50),
        id: z.number().optional(),
        usuario: z.string().optional()
    });  

    const location = useLocation();
    const produtoConcorrente = location.state?.produtosConcorrenteFilterForm as ProdutoConcorrenteFilterForm;

    const { control, handleSubmit, reset, formState: { errors } } = useForm<ProdutoConcorrenteFilterForm>({
        resolver: zodResolver(ProdutoConcorrenteSchema),
        defaultValues: {
            ...ProdutoConcorrenteDefaultFilters,
            ...produtoConcorrente

        }
    });
    type ProdutoConcorrenteFormData = z.infer<typeof ProdutoConcorrenteSchema>;

    if (isEdit) {
        console.log(produtoConcorrente);
        useDispatchRouteChangeEvent({ data: { title: 'Edição de Produtos Concorrente' } });
    } else {
        useDispatchRouteChangeEvent({ data: { title: 'Cadastrar Produtos Concorrente' } });
    }

    const onSubmit = (data: ProdutoConcorrenteFormData) => {
        data.usuario = '9467';
        if (!isEdit) {
            importacaoService.createConcorrentesProdutos(data)
                .then((response) => {
                    toast.success('Salvo com sucesso!');
                    navigate(`/importacao-Produtos-Concorrentes`);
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


    const renderActions = useMemo(() => {
        return (
            <>
                <Button
                    component={RouterLink}
                    href="/importacao-Produtos-Concorrentes"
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
                            goToBackHref="/importacao-Produtos-Concorrentes"
                            routerLink={RouterLink}
                        />
                    </Stack>
                </Stack>
                <Stack>
                    <Card>
                        <Grid >
                            <Typography variant="h6" color="text.primary">
                                Importação - Concorrentes
                            </Typography>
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
                                        label='Descrição'
                                        name='descricao'
                                        inputProps={{ maxLength: 50 }}
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                    </Card>
                </Stack>
            </Stack>
        </React.Fragment>
    );
}
