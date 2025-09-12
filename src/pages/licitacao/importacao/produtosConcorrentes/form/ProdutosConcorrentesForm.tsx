import { Stack } from "@mui/system";
import { Button, Card, InputControl, SubHeader } from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Grid2 as Grid } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import React, { useMemo } from "react";
import {
  ProdutoConcorrenteDefaultFilters,
  ProdutoConcorrenteFilterForm,
} from "../../types/ProdutosConcorrenteTypes";
import importacaoService from "../../services/ImportacaoService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams, useLocation } from "react-router";
import { RouterLink } from "@/components";
import Typography from "@mui/material/Typography";
import { toast } from "react-toastify";
import { z } from "zod";

export function ProdutosConcorrentesForm() {
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const isEdit = Boolean(pathname.includes("/edit"));

  const ProdutoConcorrenteSchema = z.object({
    descricao: z.string().min(1, "Descrição é obrigatória").max(50),
    id: z.number().optional(),
    usuario: z.string().optional(),
  });

  const produtoConcorrente =
    state?.produtosConcorrenteFilterForm as ProdutoConcorrenteFilterForm;

  const { control, handleSubmit } = useForm<ProdutoConcorrenteFilterForm>({
    resolver: zodResolver(ProdutoConcorrenteSchema),
    defaultValues: {
      ...ProdutoConcorrenteDefaultFilters,
      ...produtoConcorrente,
    },
  });
  type ProdutoConcorrenteFormData = z.infer<typeof ProdutoConcorrenteSchema>;

  useDispatchRouteChangeEvent({
    data: {
      title: `${isEdit ? "Edição" : "Cadastro"} de Produtos Concorrentes`,
    },
  });

  const onSubmit = (data: ProdutoConcorrenteFormData) => {
     if (data.descricao.trim().length <= 3) {
        toast.error("descrição em branca ou muito curta");
        return;
    }
    data.usuario = "9467";
    if (!isEdit) {
      importacaoService
        .createConcorrentesProdutos(data)
        .then((response) => {
          toast.success("Salvo com sucesso!");
          navigate(`/importacao-produtos-concorrentes`);
          return response;
        })
        .catch((error) => {
          const response = error?.response;
          if (Array.isArray(response?.data?.errors)) {
            const messages = response.data.errors.flatMap((item) =>
              item.split(";")
            );

            toast.error(() => (
              <Stack>
                {messages.map((msg, idx) => (
                  <Typography key={idx} fontSize="0.8rem">
                    - {msg}
                  </Typography>
                ))}
              </Stack>
            ));
          } else if (response?.data?.error) {
            toast.error(response.data.error);
          } else {
            toast.error("Erro inesperado ao salvar o registro.");
          }
        });
    } else {
      importacaoService
        .updateConcorrentesProdutos(data)
        .then((response) => {
          toast.success("Salvo com sucesso!");
        })
        .catch((error) => {
          const response = error?.response;

          // Erro com array de mensagens
          if (Array.isArray(response?.data?.errors)) {
            const messages = response.data.errors.flatMap((item) =>
              item.split(";")
            );

            toast.error(() => (
              <Stack>
                {messages.map((msg, idx) => (
                  <Typography key={idx} fontSize="0.8rem">
                    - {msg}
                  </Typography>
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
          href="/importacao-produtos-concorrentes"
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
    <>
      <Stack direction="column" flexGrow={1} gap={"14px"}>
        <Stack>
          <Stack>
            <SubHeader
              actions={renderActions}
              goToBackLabel="Voltar"
              goToBackHref="/importacao-produtos-concorrentes"
              routerLink={RouterLink}
            />
          </Stack>
        </Stack>
        <Stack>
          <Card>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Descrição"
                name="descricao"
                inputProps={{ maxLength: 50 }}
              />
            </Grid>
          </Card>
        </Stack>
      </Stack>
    </>
  );
}
