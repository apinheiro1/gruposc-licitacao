import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  Button,
  Card,
  InputControl,
  Select,
  SelectControl,
  SubHeader,
  Table,
  TableColumnDef,
} from "gruposc-ui";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { RouterLink } from "@/components";
import { Grid2 as Grid, IconButton } from "@mui/material";
import { RiAddFill } from "react-icons/ri";
import { height } from "@mui/system";
import { PiPencilSimple } from "react-icons/pi";
import { MdDelete } from "react-icons/md";

import {
  ChecklistFormData,
  ChecklistSchema,
  defaultChecklistFormData,
} from "./ChecklistForm.Schema";

// const schema = zod.object({
//   cliente: zod.string().nonempty(),
//   status: zod.boolean().refine((val) => val !== undefined, {
//     message: "Status é Obrigatorio",
//   }),
// });

// const defaultValues = {

// } satisfies ChecklistApi;

export default function ChecklistForm() {
  useDispatchRouteChangeEvent({ data: { title: "Cadastrar  Checklist" } });

  // const { data } = useVMIClienteQuery();

  const {
    control,
    handleSubmit,
    formState: { isSubmitted },
  } = useForm<ChecklistFormData>({
    defaultValues: defaultChecklistFormData,
    resolver: zodResolver(ChecklistSchema),
  });

  // const onSubmit = useCallback(
  //   async (data: any) => {
  //     await new Promise((resolve) => setTimeout(resolve, 1000));
  //     const result = await api
  //       .get("")
  //       .then((reesult) => console.log(reesult))
  //       .catch((error) => console.log(error));
  //   },
  //   [api]
  // );

  const renderActions = useMemo(() => {
    return (
      <>
        {/* <Link to="/premissas"> */}
        <Button
          component={RouterLink}
          href="/checklist"
          variant="outlined"
          color="primary"
        >
          Cancelar
        </Button>
        {/* </Link> */}
        <Button
          variant="contained"
          color="primary"
          disabled={isSubmitted}
          // onClick={handleSubmit(onSubmit)}
        >
          Salvar
        </Button>
      </>
    );
  }, []);

  function getTableColumns() {
    const columns: TableColumnDef<any>[] = [
      { field: "seq", name: "Seq." },
      { field: "codigo", name: "Código" },
      { field: "item", name: "Item" },
      { field: "qtdEdital", name: "Qtd Edital" },
      { field: "vlTotal", name: "Vl Total" },
      {
        field: "actions",
        name: "Actions",
        width: "120px",
        formatter: (row): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <Link to={`/checklist/${row.checkListId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
            <IconButton>
              <MdDelete />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
  }

  return (
    <>
      <Stack direction="column" flexGrow={1} gap={"14px"}>
        <Stack>
          <SubHeader
            actions={renderActions}
            goToBackLabel="Voltar"
            goToBackHref="/premissas"
            routerLink={RouterLink}
          />
        </Stack>
        <Stack>
          <Grid container spacing="14px">
            <Grid
              size={{
                lg: 9,
                md: 9,
                xs: 12,
              }}
              container
              spacing="14px"
            >
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    Dados do cliente
                  </Typography>
                </Stack>
                <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                  <Grid
                    size={{
                      lg: 4,
                      md: 4,
                      xs: 12,
                    }}
                  >
                    <InputControl control={control} label="CNPJ" name="clienteCNPJ" />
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
                      label="Razão Social"
                      name="razao"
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
                      label="Codigo ERP"
                      name="cod"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 4,
                      md: 4,
                      xs: 12,
                    }}
                  >
                    <InputControl control={control} label="UF" name="uf" />
                  </Grid>
                  <Grid
                    size={{
                      lg: 4,
                      md: 4,
                      xs: 12,
                    }}
                  >
                    <InputControl control={control} label="ICMS" name="icms" />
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
                      label="Código SAP"
                      name="clienteIdSap"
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
                      label="Modalidade"
                      name="modalidadeId"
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
                      label="Status do Checklist"
                      name="status"
                    />
                  </Grid>
                </Grid>
              </Card>
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    Dados do edital
                  </Typography>
                </Stack>
                <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Código edital"
                      name="edital"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Código do processo"
                      name="processo"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Total em títulos"
                      name="totalTitulo"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Títulos acima 90d"
                      name="titulosAcima"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data de abertura"
                      name="dtAbertura"
                    />
                  </Grid>
                  {/* <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Hora de abertura"
                      name="horaDeAbertura"
                    />
                  </Grid> */}
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data do credenciamento"
                      name="dtCredenc"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data envio documentos"
                      name="dtEnvioDoc"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Data limite"
                      name="dtLimite"
                    />
                  </Grid>
                  {/* <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Hora limite"
                      name="horaLimite"
                    />
                  </Grid> */}
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Forma de envio"
                      name="formaEnvioId"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Prazo entrega (dias)"
                      name="prazoEntregaDias"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Vigência do contrato"
                      name="vigencia"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Desconto CAP"
                      name="cap"
                    />
                  </Grid>

                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Percent. desconto CAP"
                      name="capPorcent"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 3,
                      md: 3,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Importância"
                      name="nivelImportanciaId"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Responsável conferência (1)"
                      name="responsConferenc1"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Responsável conferência (2)"
                      name="responsConferenc2"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Responsável captação"
                      name="responsCaptacao"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Responsável processo"
                      name="responsAutoriz"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Validade exigida"
                      name="validadeExigida"
                    />
                  </Grid>
                  <Grid
                    size={{
                      lg: 6,
                      md: 6,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Portal pago"
                      name="portalPago"
                    />
                  </Grid>
                </Grid>
              </Card>
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    Dados dos itens
                  </Typography>
                </Stack>
                <Stack>
                  {/* <Grid container columnSpacing={2} flexGrow={1} wrap="wrap"> */}
                  <Stack>
                    <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
                      {/* <Grid
                        size={{
                          lg: 6,
                          md: 6,
                          xs: 12,
                        }}
                      >
                        <InputControl
                          control={control}
                          label="Item"
                          name="searchItem"
                          helper="Digite para buscar"
                        />
                      </Grid> */}
                      <Grid
                        size={{
                          lg: 6,
                          md: 6,
                          xs: 12,
                        }}
                      >
                        <Stack
                          flexBasis={0}
                          flexGrow={1}
                          direction="row"
                          sx={{ height: "100%", paddingTop: "2px" }}
                          gap={2}
                        >
                          <Stack
                            sx={{ height: "100%" }}
                            justifyContent="center"
                          >
                            <Button
                              variant="outlined"
                              startIcon={<RiAddFill />}
                            >
                              Novo
                            </Button>
                          </Stack>

                          <Stack justifyContent="center">
                            <Stack
                              sx={{
                                height: "34px",
                                background: "var(--mui-palette-primary-main)",
                                borderRadius: "8px",
                                padding: "0 4px 0 10px",
                              }}
                              alignItems="center"
                              direction="row"
                            >
                              <Stack
                                sx={{
                                  color: "#fff",
                                  padding: "0 10px 0 0",
                                  textWrap: "nowrap",
                                }}
                                flexWrap="nowrap"
                              >
                                Valor total
                              </Stack>
                              <Stack
                                sx={{
                                  background: "#fff",
                                  color: "var(--mui-palette-primary-main)",
                                  padding: "0px 10px",
                                  borderRadius: "0px 6px 6px 0px",
                                  height: "26px",
                                  textWrap: "nowrap",
                                }}
                              >
                                R$ 1.100.450,00
                              </Stack>
                            </Stack>
                          </Stack>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Stack>
                  <Stack sx={{ marginTop: 2 }}>
                    <Table
                      rows={[]}
                      columns={getTableColumns()}
                      selectable={false}
                      // isLoading={isLoadingData}
                      // pagination={false}
                    />
                  </Stack>
                  {/* </Grid> */}
                </Stack>
              </Card>
            </Grid>

            <Grid
              size={{
                lg: 3,
                md: 3,
                xs: 12,
              }}
            >
              <Card>
                <Stack>
                  <Typography
                    sx={{ fontSize: 18 }}
                    color="var(--mui-palette-primary-main)"
                  >
                    Observações Internas
                  </Typography>
                </Stack>
                <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
                  <Grid
                    size={{
                      lg: 12,
                      md: 12,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Observação"
                      name="observacao"
                    />
                  </Grid>
                  {/* <Grid
                    size={{
                      lg: 12,
                      md: 12,
                      xs: 12,
                    }}
                  >
                    <InputControl
                      control={control}
                      label="Link da pasta"
                      name="linkPasta"
                    />
                  </Grid> */}
                </Grid>
              </Card>
            </Grid>
          </Grid>
        </Stack>
      </Stack>
    </>
  );
}
