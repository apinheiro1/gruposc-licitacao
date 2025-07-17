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
import { Container, Chip, FormControlLabel, Grid2 as Grid, IconButton, Checkbox } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState, useMemo } from "react";
import { ResponsavelApiList, ResponsavelDefaultFilters, ResponsavelFilterForm } from "../../types/ResponsaveisTypes";
import importacaoService from "../../services/ResponsavelService";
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


export function AnalistaForm() {
    useDispatchRouteChangeEvent({ data: { title: "Analistas de Propostas de Licitação" } });

    const [data, setData] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState(0);
    const pageSize = 50;
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const isEdit = Boolean(id);
    const { nome } = location.state || {};
    const { cargo } = location.state || {};
    const { cpf } = location.state || {};
    const { rg } = location.state || {};
    const { ativo } = location.state || {};
    const navigate = useNavigate();
    const ResponsavelSchema = z.object({
        nome: z.string().min(1, "Descrição é obrigatória").max(50),
        cargo: z.string().min(1, "Descrição é obrigatória").max(50),
        cpf: z.string().min(1, "Descrição é obrigatória").max(50),
        id: z.string().optional(),
        usuario: z.string().optional()
    });

    console.log(location.state);
    const { control, handleSubmit, setValue, formState: { errors } } = useForm<ResponsavelFilterForm>({
        resolver: zodResolver(ResponsavelSchema),
        defaultValues: {
            ...ResponsavelDefaultFilters,
            nome: nome || "",
            id: id || "",
            cargo: cargo || "",
            rg: rg || "",
            cpf: cpf || "",
            ativo: ativo || null
        },
    });
    type ResponsavelFormData = z.infer<typeof ResponsavelSchema>;

    if (isEdit) {
        useDispatchRouteChangeEvent({ data: { title: 'Edição de Propostas de Licitação' } });
    } else {
        useDispatchRouteChangeEvent({ data: { title: 'Cadastrar Propostas de Licitação' } });
    }

    const onSubmit = (data: ResponsavelFormData) => {
        if (!isEdit && id != null) {
            importacaoService.createConcorrentesProdutos(data)
                .then((response) => {
                    toast.success('Salvo com sucesso!');

                    const id = response?.data?.id;

                    if (!isEdit && id != null) {
                        navigate(`/analistaresponsavel/${id}/edit`);
                    }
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

                    const id = response?.data?.id;

                    if (!isEdit && id != null) {
                        navigate(`/analistaresponsavel/${id}/edit`);
                    }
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
                    href="/analistaresponsavel"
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
                            goToBackHref="/analistaresponsavel"
                            routerLink={RouterLink}
                        />
                    </Stack>
                </Stack>
                <Stack>
                    <Card>
                        <Grid >
                            <Typography variant="h6" color="text.primary">
                                Analistas de Propostas de Licitação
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
                                        label='cpf'
                                        name='cpf'
                                        inputProps={{ maxLength: 50 }}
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
                                        label='nome'
                                        name='nome'
                                        inputProps={{ maxLength: 50 }}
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
                                        label='rg'
                                        name='rg'
                                        inputProps={{ maxLength: 50 }}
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
                                        label='cargo'
                                        name='cargo'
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
