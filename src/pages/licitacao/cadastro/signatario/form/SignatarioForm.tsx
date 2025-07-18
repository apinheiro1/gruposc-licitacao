import { Stack } from "@mui/system";
import {    
    Button,
    Card,    
    InputControl,        
    SubHeader,
    SelectControl
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Grid2 as Grid, IconButton, Checkbox } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState, useMemo } from "react";
import { ResponsavelDefaultFilters, ResponsavelFilterForm } from "../../types/ResponsaveisTypes";
import signatarioService from "../services/SignatarioService";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams, useLocation } from 'react-router';
import { RouterLink } from '@/components';
import Typography from '@mui/material/Typography';
import { toast } from 'react-toastify';
import { z } from "zod";


export function SignatarioForm() {
    useDispatchRouteChangeEvent({ data: { title: "Analistas de Propostas de Licitação" } });  
    const { id } = useParams<{ id: string }>();    
    const isEdit = Boolean(id);    
    const navigate = useNavigate();
    const ResponsavelSchema = z.object({
        nome: z.string().min(1, "Descrição é obrigatória").max(50),
        cargo: z.string().min(1, "Descrição é obrigatória").max(50),
        cpf: z.string().min(1, "Descrição é obrigatória").max(50),
        id: z.string().optional(),
        usuario: z.string().optional()
    });

    const location = useLocation();
    const resp = location.state?.responsavelFilterForm as ResponsavelFilterForm;   
    const { control, handleSubmit, reset, formState: { errors } } = useForm<ResponsavelFilterForm>({
        resolver: zodResolver(ResponsavelSchema),
        defaultValues: {
            ...ResponsavelDefaultFilters,
            ...resp

        }
    });
    type ResponsavelFormData = z.infer<typeof ResponsavelSchema>;

    if (isEdit) {
        useDispatchRouteChangeEvent({ data: { title: 'Edição de Propostas de Licitação' } });
    } else {
        useDispatchRouteChangeEvent({ data: { title: 'Cadastrar Propostas de Licitação' } });
    }


    const onSubmit = (data: ResponsavelFormData) => {
        if (!isEdit && id != null) {
            signatarioService.create(data)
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
            signatarioService.update(data)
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
                                        label='Cpf'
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
                                        label='Nome'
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
                                        label='Rg'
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
                                        label='Cargo'
                                        name='cargo'
                                        inputProps={{ maxLength: 50 }}
                                    />
                                </Grid>  

                                <Grid size={{ md: 4, xs: 12, }}>
                                    <SelectControl
                                        control={control}
                                        label="Status"
                                        name="ativo"
                                        options={[
                                            { value: "true", label: "Ativo" },
                                            { value: "false", label: "Inativo" },
                                        ]}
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
