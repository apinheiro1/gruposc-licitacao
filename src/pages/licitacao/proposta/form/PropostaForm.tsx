import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import Stack from '@mui/material/Stack';
import { Tabs, Tab, FormControlLabel } from "@mui/material";
import Typography from '@mui/material/Typography';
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
} from 'gruposc-ui';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router';
import { RouterLink } from '@/components';
import { Checkbox, Grid2 as Grid, IconButton } from '@mui/material';
import { RiAddFill } from 'react-icons/ri';
import { Box, color, height } from '@mui/system';
import { MdCheck, MdDelete, MdEdit } from 'react-icons/md';

import {
  ChecklistFormData,
  ChecklistItemFormData,
  ChecklistProductItemData,
  ChecklistSchema,
  ListChecklistGridItemSchema,
} from './PropostaForm.Schema';

import { useQuery } from '@tanstack/react-query';
import ModalidadeService from '../services/ModalidadeService';
import ResponsavelProcessoService from '../services/ResponsavelProcessoService';
import {
  PropostaStatus
} from '../constants/PropostaConstants';
import FormaEnvioService from '../services/FormaEnvioService';
import { ChecklistNewItemForm } from './PropostaNewItemForm';;
import { toast } from 'react-toastify';
import { useCellInputOnBlur } from './useCellInputOnBlur';
import { useCellCheckboxOnChange } from './useCellCheckboxOnChange';
import { ChecklistTypesUtils, PropostaApiList } from '../types/PropostaTypes';
import ChecklistService from '../services/ChecklistService';
import { useCellSelectOnChange } from './useCellSelectOnChange';
import EstabelecimentosService from '../services/EstabelecimentosService';
import { useCellInputNumberOnBlur } from './useCellInputNumberOnBlur';



const OPTIONS_STATUS = Object.values(PropostaStatus);


export default function PropostaForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const [openFormItem, setOpenFormItem] = useState(false);
  const [productItems, setProductItems] = useState<ChecklistItemFormData[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [errosNaGrid, setErrosNaGrid] = useState<
    {
      [key: string]: string;
    }[]
  >([]);


  useDispatchRouteChangeEvent({ data: { title: 'Licitação Proposta' } });

  const { data: checklistData, isLoading: loadingChecklist } = useQuery({
    queryKey: ['propostaId', id],
    queryFn: () => ChecklistService.getChecklist1(id!),
    enabled: isEdit,
  });


  const { data: formasEnvio, isLoading: loadingFormasEnvio } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ['formasEnvio'],
    queryFn: () =>
      FormaEnvioService.list().then((data) =>
        data.map((item) => ({
          label: item.descricao,
          value: item.id,
        }))
      ),
  });

  const { data: estabelecimentos, isLoading: loadingEstabelecimento } =
    useQuery<SelectOptionType[]>({
      queryKey: ['estabelecimentos'],
      queryFn: () =>
        EstabelecimentosService.list().then((res) =>
          res.data.map((item) => ({
            label: `${item.ufId} - ${item.estabelecimentoId}`,
            value: item.descricao,
          }))
        )

    });

  const { data: modalidades, isLoading: loadingModalidades } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ['modalidades'],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: responsaveis, isLoading: loadingResponsaveis } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ['responsaveis'],
    queryFn: () =>
      ResponsavelProcessoService.list().then((data) =>
        data.map((item) => ({
          label: item.nome,
          value: item.nome,
        }))
      ),
  });


  const {
    control,
    watch,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ChecklistFormData>({
    resolver: zodResolver(ChecklistSchema),
  });


  useForm<ChecklistFormData>({
    resolver: zodResolver(ChecklistSchema),
  });


  const propostaId = watch('propostaId');
  const orgaoRazaoSocial = watch('orgaoRazaoSocial');
  const {
    control: controlItem,
    handleSubmit: handleSubmitItem,
    setValue: setValueItem,
  } = useForm<ChecklistProductItemData>({
    defaultValues: {
      item: null,
    },
  });

  useEffect(() => {
    if (
      isEdit &&
      checklistData != null &&
      Array.isArray(formasEnvio) &&
      Array.isArray(modalidades) &&
      Array.isArray(responsaveis) &&
      formasEnvio.length > 0 &&
      modalidades.length > 0 &&
      responsaveis.length > 0
    ) {
      {
        const { formData, prdItens } = ChecklistTypesUtils.loadDataForm(
          checklistData[value],
          null,
          formasEnvio,
          modalidades,
          responsaveis
        );

        reset(formData);

        setProductItems(prdItens);
      };
    }
  }, [isEdit, checklistData, formasEnvio, modalidades, responsaveis]);


  const initialTab = useMemo(() => {
    if (!id || !Array.isArray(checklistData)) return 0;
    const idx = checklistData.findIndex((p) => String(p.propostaId) === id);
    return idx >= 0 ? idx : 0;
  }, [id, checklistData]);

  useEffect(() => {
    if (!id || !Array.isArray(checklistData)) return;
    const idx = checklistData.findIndex((p) => String(p.propostaId) === id);
    if (idx >= 0) {
      setValue1(idx);
    }
  }, [id, checklistData]);

  const [value, setValue1] = useState(initialTab);
  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue1(newValue);
    {
      {
        const { formData, prdItens } = ChecklistTypesUtils.loadDataForm(
          checklistData[newValue],
          null,
          formasEnvio,
          modalidades,
          responsaveis
        );

        reset(formData);
        setProductItems(prdItens);
      };
    }
  };


  const checklistArray = Array.isArray(checklistData) ? checklistData : checklistData ? [checklistData] : [];
  const dialog = useDialogConfirm<{ index: number }>();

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
        onConfirm={handleOnConfirmDelete}
        maxWidth='xs'
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);



  const [timbrado, setTimbrado] = useState(true);
  const fetchHtmlFromAPI = async (propostaId: number) => {
    const response = await fetch(`https://dev-onconext-bff.gruposc.local/licitacao-proposta/api/v1/proposta/GetPropostasHtmlAsync?propostaId=${propostaId}&timbrado=${timbrado}`);
    const html = await response.text();
    return html;
  };

  const handleVisualizar = async (propostaId: number) => {
    try {
      const html = await fetchHtmlFromAPI(propostaId);
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error) {
      console.error('Erro ao visualizar proposta:', error);
    }
  };

  const handleDownload = async (propostaId: number) => {
    try {
      const html = await fetchHtmlFromAPI(propostaId);
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'proposta.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // libera a memória
    } catch (error) {
      console.error('Erro ao baixar proposta:', error);
    }
  };

  function onSubmit(data: ChecklistFormData) {
    const gridErrors = checkErrosOnGrid();

    setErrosNaGrid(gridErrors);

    if (productItems.length > 0) {
      if (gridErrors.length === 0) {
        const payload = ChecklistTypesUtils.toSaveApi(
          data,
          productItems,
          total
        );
        ChecklistService.create(payload)
          .then((response) => {
            if (response.success) {
              toast.success('Salvo com sucesso!');

              if (!isEdit && response?.data?.id != null) {
                navigate(`/proposta/${response?.data?.id}/edit`);
              }
            } else {
              toast.error('Algo impediu de salvar o registro!');
            }
            return response;
          })
          .catch(({ response }) => {
            if (
              Array.isArray(response?.data?.errors) &&
              response.data.errors.length > 0
            ) {
              const messages = [];

              response.data.errors.forEach((item) => {
                messages.push(...item.split(';'));
              });

              if (messages.length > 0) {
                toast.error(() => (
                  <Stack>
                    {messages.map((msg) => (
                      <Typography fontSize='0.8rem'>- {msg}</Typography>
                    ))}
                  </Stack>
                ));
              }
            }
          });
      } else {
        toast.error('Preencha corretamente todos os campos dos itens');
      }
    } else {
      toast.error('Devem existir itens adicionados');
    }
  }


  function handleClose() {
    setOpenFormItem(false);
  }

  function handleAddNewItem(newItem: ChecklistItemFormData) {
    setProductItems([...productItems, newItem]);
  }


  function checkErrosOnGrid() {
    const resultado = ListChecklistGridItemSchema.safeParse(productItems);

    if (!resultado.success) {
      const gridErrors = resultado.error.issues.reduce<
        Record<string, string>[]
      >((acc, issue) => {
        const [idx, key] = issue.path;
        if (typeof idx === 'number' && typeof key === 'string') {
          acc[idx] = acc[idx] ?? {};
          acc[idx][key] = issue.message;
        }
        return acc;
      }, []);

      return gridErrors;
    }

    return [];
  }





  function handleOnConfirmDelete() {
    setProductItems(productItems.filter((_, idx) => idx !== dialog.data.index));
    dialog.handleClose();
  }

  function getTableColumns() {
    const columns: AgColDef<ChecklistItemFormData, any>[] = [
      {
        field: 'sequencia',
        headerName: 'Seq.',
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            'sequencia',
            rowIndex,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.['sequencia']);

          return (
            <Box
              height='100%'
              display='flex'
              justifyContent='center'
              alignItems='center'
            >
              <Input error={hasError} {...inputProps} />
            </Box>
          );
        },
      },
      { field: 'itemId', headerName: 'item Id' },
      { field: 'codigoSap', headerName: 'Produto' },
      { field: 'itemNome', headerName: 'Item', minWidth: 260 },
      {
        field: 'licitLab',
        headerName: 'Licit. Lab',
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellInputOnBlur<ChecklistItemFormData>(
            row!,
            'licitLab',
            rowIndex,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.['licitLab']);
          return (
            <Box
              height='100%'
              display='flex'
              justifyContent='center'
              alignItems='center'
            >
              <Input error={hasError} {...inputProps} />
            </Box>
          );
        },
      },


      {
        field: 'itemId',
        headerName: 'Concorrentes',
        minWidth: 100,
        cellRenderer: ({
          data: row,
          node: { rowIndex },
        }): React.JSX.Element => (
          <Stack direction='row' gap='4px'>
            <IconButton>
              <MdEdit />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
  }



  return (
    <>
      <Stack spacing={2} >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Dados das Propostas
          </Typography>
          <Stack direction="row" gap={2} alignItems="flex-end">
            <Button
              component={RouterLink}
              href='/proposta'
              variant='contained'
              color='primary'
            >
              Novo
            </Button>
            <Button
              component={RouterLink}
              href='/proposta'
              variant='outlined'
              color='primary'
            >
              Voltar
            </Button>
          </Stack>
        </Box>
        <Tabs
          value={value} onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: "1px solid #ddd",
            minHeight: 40,
            "& .MuiTab-root": { minHeight: 40, textTransform: "none" }
          }}
        >
          {checklistArray?.map((p, index) => (
            <Tab
              value={index}
              key={index}
              label={
                <Stack direction="row" alignItems="center" spacing={1}>
                  <span>{`Proposta: ${p.propostaId}, Loja ${p.estabelecimentoId} - ${p.empresaUF}`}</span>
                </Stack>
              }
            />
          ))}
        </Tabs>
        {checklistArray?.map((p, index) => (
          value === index && (
            <Stack direction='column' flexGrow={1} gap={'14px'}>
              <Stack>
                <Grid container spacing='14px'>
                  <Grid
                    size={{
                      lg: 12,
                      md: 12,
                      xs: 12,
                    }}
                    container
                    spacing='14px'
                  >
                    <Grid
                      size={{
                        lg: 12,
                        md: 12,
                        xs: 12,
                      }}
                      container
                      spacing='14px'
                    >
                      <Card>
                        <Grid container columnSpacing={2} flexGrow={1} wrap='wrap'>
                          <Grid
                            size={{
                              lg: 2,
                              md: 2,
                              xs: 3,
                            }}
                          >
                            <Stack direction="column" spacing={1}>
                              <strong>{`Proposta Id: ${p.propostaId}`}</strong>
                            </Stack>

                            <Grid
                              size={{
                                lg: 12,
                                md: 12,
                                xs: 12,
                              }}
                            >
                              <Stack direction="column" gap={5} alignItems="flex-start" mt={2} sx={{ fontSize: 13 }}>
                                Gerada em:  {new Date(p.dataProposta).toLocaleString("pt-BR", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit"
                                }).replace(",", "")} <br />
                                CheckList de Origem:  {p.checklistOrigem} <br />
                                Contrato Gerado : {p.contratoLicitacao.contratoLicitacaoId}{" "}{p.contratoLicitacao.contratoStatusId ? `(${p.contratoLicitacao.contratoStatusId})` : ""}
                              </Stack>
                            </Grid>


                          </Grid>
                          <Grid
                            size={{
                              lg: 4,
                              md: 4,
                              xs: 12,
                            }}
                          >
                            <AutocompleteControl
                              control={control}
                              label='Status do Processo'
                              name='status'
                              options={OPTIONS_STATUS}
                              disabled
                            />
                          </Grid>
                          <Grid
                            justifyContent={'flex-end'}
                            size={{
                              lg: 4,
                              md: 4,
                              xs: 12,
                            }}
                          >
                            <Stack
                              direction={'row'}
                              justifyContent={'flex-end'}
                              alignItems={'flex-end'}

                            >
                              <Stack spacing={1} alignItems="center">
                                <Stack direction="row" spacing={2}>

                                  {id && (
                                    <Button variant='contained' color='primary'>
                                      Gerar Contrato
                                    </Button>
                                  )}

                                  {id && (
                                    <Button variant='contained' color='primary'>
                                      Histórico
                                    </Button>
                                  )}
                                  <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleVisualizar(p.propostaId)}
                                  >
                                    Imprimir
                                  </Button>

                                  <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleDownload(p.propostaId)}
                                  >
                                    Baixar
                                  </Button>

                                  <Button
                                    variant='contained'
                                    color='primary'
                                    onClick={handleSubmit((data) => onSubmit(data))}
                                  >
                                    Salvar
                                  </Button>

                                </Stack>

                                {/* linha do checkbox centralizado */}
                                <Stack ml={20}>
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        checked={timbrado}
                                        onChange={(e) => setTimbrado(e.target.checked)}
                                      />
                                    }
                                    label="Imprimir Timbrado"
                                  />
                                </Stack>
                              </Stack>
                            </Stack>
                          </Grid>

                        </Grid>
                      </Card>


                      <Card>
                        <Grid container spacing={2} alignItems="stretch" >
                          {/* Card: Dados do Órgão/Cliente */}
                          <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                            <Stack spacing={2}>
                              <Stack spacing={2} >
                                <Typography sx={{ fontSize: 15 }} color="var(--mui-palette-primary-main)">
                                  <strong>Dados do Órgão/Cliente</strong>
                                </Typography>
                                <Card height={316}>
                                  <Grid container spacing={2} >
                                    {/* Coluna 1 */}
                                    <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                      <InputControl control={control} label="CNPJ" name="orgaoCnpj" disabled />
                                      <InputControl control={control} label="Razão Social" name="orgaoRazaoSocial" disabled />
                                      <InputControl control={control} label="UF" name="orgaoUf" disabled />
                                    </Grid>
                                    {/* Coluna 2 */}
                                    <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                      <InputControl control={control} label="ICMS" name="orgaoIcms" disabled />
                                      <AutocompleteControl control={control} label="Modalidade" name="orgaoModalidadeId" options={modalidades} disabled />
                                      <InputControl control={control} label="Responsável Captação" name="orgaoRazaoSocial" disabled />
                                      <Stack spacing={500}></Stack>
                                    </Grid>
                                  </Grid>
                                </Card>
                              </Stack>



                              {/* Card: Dados da Empresa/Estabelecimento */}

                              <Grid size={{ lg: 12, md: 12, xs: 12 }}>
                                <Stack spacing={2}>

                                  <Stack spacing={2} >
                                    <Typography sx={{ fontSize: 15 }} color="var(--mui-palette-primary-main)">
                                      <strong>Dados da Empresa/Estabelecimento</strong>
                                    </Typography>
                                    <Card height={465}>
                                      <Grid container spacing={2}>
                                        {/* Coluna 1 */}
                                        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                          <InputControl control={control} label="CNPJ" name="orgaoRazaoSocial" disabled />
                                          <InputControl control={control} label="I.E." name="orgaoRazaoSocial" disabled />
                                          <InputControl control={control} label="Razão Social" name="orgaoRazaoSocial" disabled />
                                          <AutocompleteControl control={control} label="Dados Bancários" name="orgaoRazaoSocial" options={modalidades} />
                                        </Grid>

                                        {/* Coluna 2 */}
                                        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                          <InputControl control={control} label="Telefone" name="orgaoRazaoSocial" disabled />
                                          <InputControl control={control} label="Email" name="orgaoRazaoSocial" disabled />
                                          <AutocompleteControl control={control} label="Endereço" name="orgaoRazaoSocial" options={modalidades} />
                                          <AutocompleteControl control={control} label="Informações da loja" name="orgaoRazaoSocial" options={modalidades} />
                                        </Grid>
                                      </Grid>

                                      <Grid
                                        size={{
                                          lg: 12,
                                          md: 12,
                                          xs: 12,
                                        }}
                                        marginTop={"1rem"}
                                      >
                                        <InputControl
                                          control={control}
                                          label="Observações"
                                          name="orgaoRazaoSocial"
                                          multiline
                                          minRows={3}
                                        />
                                      </Grid>
                                    </Card>
                                  </Stack>
                                  <Card>
                                    <InputControl control={control} label="Validade do Produto" name="orgaoRazaoSocial" multiline minRows={1} disabled />
                                  </Card>
                                  <Card>
                                    <Grid size={{ lg: 12, md: 12, xs: 12 }}>
                                      <InputControl control={control} label="Link da Pasta" name="orgaoRazaoSocial" disabled />
                                    </Grid>
                                  </Card>
                                </Stack>
                              </Grid>
                            </Stack>
                          </Grid>

                          {/* Card: Edital */}
                          <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                            <Stack spacing={2}>

                              <Stack spacing={2}>
                                <Typography sx={{ fontSize: 15 }} color="var(--mui-palette-primary-main)">
                                  <strong>Edital</strong>
                                </Typography>
                                <Card>
                                  <Grid container spacing={2}>
                                    {/* Coluna 1 */}
                                    <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                      <InputControl control={control} label="Edital" name="orgaoRazaoSocial" disabled />
                                      <InputControl control={control} label="Processo" name="orgaoRazaoSocial" disabled />
                                      <InputControl control={control} label="Ação Judicial" name="orgaoRazaoSocial" disabled />
                                      <InputControl control={control} label="Timbrado" name="orgaoRazaoSocial" disabled />
                                    </Grid>
                                    {/* Coluna 2 */}
                                    <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                      <AutocompleteControl control={control} label="Signatário" name="orgaoRazaoSocial" options={modalidades} disabled />
                                      <InputControl control={control} label="Analista Responsável" name="orgaoRazaoSocial" disabled />
                                      <InputControl control={control} label="Portal Pago" name="orgaoRazaoSocial" disabled />
                                    </Grid>
                                  </Grid>
                                </Card>
                              </Stack>
                              {/* Card: Proposta */}
                              <Grid size={{ lg: 12, md: 12, xs: 12 }}>
                                <Stack spacing={2}>
                                  <Typography sx={{ fontSize: 15 }} color="var(--mui-palette-primary-main)">
                                    <strong>Proposta</strong>
                                  </Typography>
                                  <Card>
                                    <Grid container spacing={2}>
                                      {/* Coluna 1 */}
                                      <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                        <InputControl control={control} label="Data da Proposta" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Data da Sessão" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Data da Retomada" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Data de Adjudicação" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Data Homologação" name="orgaoRazaoSocial" disabled />
                                        <AutocompleteControl control={control} label="Data Liberação do Contrato" name="orgaoRazaoSocial" options={modalidades} />
                                      </Grid>
                                      {/* Coluna 2 */}
                                      <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                        <InputControl control={control} label="Local de Entrega" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Vigência de Contrato" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="Validade Proposta" name="orgaoRazaoSocial" disabled />
                                        <InputControl control={control} label="PrazoEntrega" name="orgaoRazaoSocial" disabled />
                                        <AutocompleteControl control={control} label="PrazoPagamento" name="orgaoRazaoSocial" options={modalidades} />
                                        <AutocompleteControl control={control} label="Frete" name="orgaoRazaoSocial" options={modalidades} />
                                      </Grid>
                                    </Grid>
                                  </Card>
                                  <Card height={208}>
                                    <InputControl control={control} label="Declarações" name="orgaoRazaoSocial" multiline minRows={5} disabled />
                                  </Card>
                                </Stack>
                              </Grid>
                            </Stack>
                          </Grid>
                        </Grid>
                      </Card>
                    </Grid>

                    <Card>
                      <Stack>
                        <Typography
                          sx={{ fontSize: 18 }}
                          color='var(--mui-palette-primary-main)'
                        >
                          <strong>Dados dos itens</strong>
                        </Typography>
                      </Stack>
                      <Stack>
                        <Stack sx={{ marginTop: 2 }}>
                          <AgTable<ChecklistItemFormData>
                            columnDefs={getTableColumns()}
                            rowData={productItems}
                            totalCount={productItems.length}
                            paginationType='infinite'
                            pageSize={productItems.length}
                          />
                        </Stack>
                      </Stack>
                    </Card>
                  </Grid>
                </Grid>
              </Stack >
            </Stack >
          )))
        }
      </Stack >
      <ChecklistNewItemForm
        open={openFormItem}
        onClose={handleClose}
        onSave={handleAddNewItem}
      />
      {renderedDialogConfirmDelete}
    </>
  );
}
