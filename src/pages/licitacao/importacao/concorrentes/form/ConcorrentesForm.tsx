import { Stack } from "@mui/system";
import {
  Button,
  Card,
  InputControl,
  SubHeader
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import {Grid2 as Grid } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import React,{useMemo } from "react";
import { ConcorrenteDefaultFilters, ConcorrenteFilterForm } from "../../types/ConcorrenteTypes";
import importacaoService from "../../services/ImportacaoService";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams,useLocation } from 'react-router';
import { RouterLink } from '@/components';
import Typography from '@mui/material/Typography';
import { toast } from 'react-toastify';
import { z } from "zod";


export function ConcorrentesForm() {
    useDispatchRouteChangeEvent({ data: { title: "Importação -  Concorrentes" } });    
    const { pathname } = useLocation();
    const isEdit = Boolean(pathname.includes('/edit'));      
    const navigate = useNavigate();
    const ConcorrenteSchema = z.object({  
        descricao: z.string().min(1, "Descrição é obrigatória").max(50),
        id: z.number().optional(),
        usuario: z.string().optional()
    });

    const location = useLocation();
    const concorrente = location.state?.concorrenteFilterForm as ConcorrenteFilterForm;
    console.log(concorrente);
    const { control, handleSubmit, reset, formState: { errors } } = useForm<ConcorrenteFilterForm>({
        resolver: zodResolver(ConcorrenteSchema),
        defaultValues: {
            ...ConcorrenteDefaultFilters,
            ...concorrente

        }
    });
type ConcorrenteFormData = z.infer<typeof ConcorrenteSchema>;

 if (isEdit) {
    useDispatchRouteChangeEvent({ data: { title: 'Edição de  Concorrente' } });
  } else {
    useDispatchRouteChangeEvent({ data: { title: 'Cadastrar  Concorrente' } });
  }

const onSubmit = (data:ConcorrenteFormData) => {
    data.usuario = '9467';
    if (!isEdit) {
        importacaoService.createConcorrentes(data)
            .then((response) => {
                toast.success('Salvo com sucesso!');
                if (!isEdit) {
                    navigate(`/importacao-Concorrentes`);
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

    else
    {        
        importacaoService.updateConcorrentes(data)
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
          href="/importacao-Concorrentes"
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
              goToBackHref="/importacao-Concorrentes"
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
