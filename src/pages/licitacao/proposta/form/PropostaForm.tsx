import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import Stack from '@mui/material/Stack';
import { Tabs, Tab, FormControlLabel } from "@mui/material";
import Typography from '@mui/material/Typography';
import {
  AgColDef,
  AgTable,
  AutocompleteControl,
  Button,
  Card,
  Input,
  InputControl,
  Select,
  SelectOptionType,
  formatCurrency,
  useDialogConfirm,
  useCellInputWithDebounce,
  InputMoney,
  InputDateControl,
  InputNumber

} from 'gruposc-ui';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router';
import { RouterLink } from '@/components';
import { Checkbox, Grid2 as Grid, IconButton } from '@mui/material';
import { Box, color, height } from '@mui/system';
import { MdAddBox } from 'react-icons/md';
import {
  PropostaFormData,
  PropostaItemFormData,
  PropostaSchema,
  getCamposLiberados,
} from './PropostaForm.Schema';

import { useQuery } from '@tanstack/react-query';
import ModalidadeService from '../services/ModalidadeService';
import ResponsavelProcessoService from '../services/ResponsavelProcessoService';
import {
  PropostaStatus,
  PropostaStatuslab,
  PropostaStatusItem,
  PropostaStatusItemResultado
} from '../constants/PropostaConstants';
import FormaEnvioService from '../services/FormaEnvioService';
import { PropostaNewItemForm } from './PropostaNewItemForm';
import { ContratoGeradorForm } from './ContratoGeradorForm';
import { PropostaNewItemFormConcorrente } from './PropostaNewItemFormConcorrente';
import { toast } from 'react-toastify';
import { PropostaTypesUtils, PropostaApiList, PropostaHistoricoApiList } from '../types/PropostaTypes';
import PropostaService from '../services/PropostaService';
import { useCellSelectOnChange } from './useCellSelectOnChange';
import EstabelecimentosService from '../services/EstabelecimentosService';
import AnalistaService from '../services/AnalistaService';
import SignatarioService from '../services/SignatarioService';
import DadosBancarioService from '../services/DadosBancarioService';
import { PropostaHistorico } from './PropostaHistorico';

const OPTIONS_STATUS = Object.values(PropostaStatus);
const OPTIONS_PROPOSTA_ITEM = Object.values(PropostaStatusItem);
const OPTIONS_PROPOSTA_ITEM_RESULTADO = Object.values(PropostaStatusItemResultado);
const OPTIONS_PROPOSTA_SATATUS_LAB = Object.values(PropostaStatuslab);

export default function PropostaForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const [openFormItem, setOpenFormItem] = useState(false);
  const [openFormConcorrente, setOpenFormConcorrente] = useState(false);
  const [productItems, setProductItems] = useState<PropostaItemFormData[]>([]);
  const [selectedItemId, setSelectedItem] = useState<PropostaItemFormData | null>(null);
  const [initialStatus, setInitialStatus] = useState<string | null>(null);
  const [initialProductItems, setInitialProductItems] = useState<PropostaItemFormData[]>([]);
  const [openFormItemContrato, setOpenFormItemContrato] = useState(false);
  const [selectedItemIdContrato, setSelectedItemContrato] = useState<string>(null);
  const [selectedSequencialEdital, setSelectedSequencialEdital] = useState<any>(null);
  const [openPropostaHistorico, setOpenPropostaHistorico] = useState(false);
  const [historicoLista, setHistoricoLista] = useState<PropostaHistoricoApiList[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [errosNaGrid, setErrosNaGrid] = useState<
    {
      [key: string]: string;
    }[]
  >([]);
  type GridErrors = Record<number, Record<string, string>>;

  useDispatchRouteChangeEvent({ data: { title: 'Propostas de Licitação' } });


  function getDisabledFields(rowData: PropostaItemFormData) {

    const statusItem = rowData.statusItem;
    if (initialStatus === "per") {
      return {
        licitLab: true,
        principioAtivo: true,
        ean: true,
        rms: true,
        codGGREM: true,
        validade: true,
        procedencia: true,
        unidade: true,
        valorUnitOfertado: true,
        statusItem: true,
        resultado: true,
        statusLab: true,
        fabricante: true,

      }
    }
    switch (statusItem) {
      case "fra":
      case "gan":
      case "per":
      case "rev":
      case "des":
        return {
          ean: true,
          rms: true,
          codGGREM: true,
          validade: true,
          procedencia: true,
          unidade: true,
          valorUnitOfertado: true,
        };
      case "ses":
      case "rec":
        return {
          unidade: true,
          valorUnitOfertado: true,
        };
      default:
        return {};
    }
  }

  const getProposta = async () => {
    const response = await PropostaService.getPropostabyId(id);
    return response;
  };

  const { data: propostaData, isLoading: loadingChecklist, refetch: refetchChecklistData } = useQuery({
    queryKey: ['propostaData', id],
    queryFn: async () => {
      const checklistId = (await getProposta()).checklistOrigem;
      return PropostaService.getChecklistProposta(checklistId.toString());
    },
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

  const { data: analistas, isLoading: loadingAnalistas } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ['analistas'],
    queryFn: () =>
      AnalistaService.list().then((data) =>
        data.map((item) => ({
          label: item.nome,
          value: item.nome,
        }))
      ),
  });

  const { data: signatários, isLoading: loadingSignatários } = useQuery<
    SelectOptionType[]
  >({
    queryKey: ['signatários'],
    queryFn: () =>
      SignatarioService.list().then((data) =>
        data.map((item) => ({
          label: item.nome,
          value: item.cpf,
        }))
      ),
  });

  const {
    control,
    watch,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<PropostaFormData>({
    resolver: zodResolver(PropostaSchema),
  });

  useForm<PropostaFormData>({
    resolver: zodResolver(PropostaSchema),
  });

  const propostaId = watch('propostaId');
  const statusProcesso = watch('statusProcesso');
  const orgaoRazaoSocial = watch('orgaoRazaoSocial');
  const estabelecimentoId = watch('estabelecimentoId');
  const empresaUF = watch('empresaUF');
  const [camposLiberados, setCamposLiberados] = useState<string[]>([]);
  const initCamposLiberadosRef = useRef(false);


  useEffect(() => {
    if (estabelecimentoId) {
      setValue("estabelecimentoId", estabelecimentoId);
    }
  }, [estabelecimentoId, setValue]);

  const { refetch: fetchHistorico } = useQuery({
    queryKey: ["propostaHistorico", id],
    queryFn: () =>
      PropostaService.listHistorico(id).then((data) =>
        setHistoricoLista(data)
      ),
  });

  const { data: dadosbancarios = [], isLoading: loadingdadosbancarios } = useQuery<SelectOptionType[]>({
    queryKey: ['dadosbancarios'],
    queryFn: () =>
      getProposta().then((proposta) =>
        DadosBancarioService.list(proposta.estabelecimentoId).then((data) =>
          (data || []).map((item) => ({
            label: item.dadosBancarios,
            value: item.dadosBancarios,
          }))
        )
      ),
  });

  useEffect(() => {
    if (
      propostaData != null
    ) {
      {
        const { formData, prdItens } = PropostaTypesUtils.loadDataForm(
          propostaData[value],
          modalidades,
          signatários,
          analistas,
          dadosbancarios
        );

        const status = typeof formData?.statusProcesso?.value === "string" ? formData.statusProcesso.value : formData.statusProcesso;
        setInitialStatus(status);
        setInitialProductItems(prdItens);
        reset(formData);
        setProductItems(prdItens);
        if (!initCamposLiberadosRef.current) {
          const raw = formData?.statusProcesso?.value ?? formData?.statusProcesso;
          const status = typeof raw === "string" ? raw : "";
          setCamposLiberados(getCamposLiberados(status));
          initCamposLiberadosRef.current = true;
        }
      };
    }
  }, [isEdit, propostaData, formasEnvio, modalidades, responsaveis]);

  const initialTab = useMemo(() => {
    if (!id || !Array.isArray(propostaData)) return 0;
    const idx = propostaData.findIndex((p) => String(p.propostaId) === id);
    return idx >= 0 ? idx : 0;
  }, [id, propostaData]);

  const renderedModalPropostaHistorico = useMemo(() => {
    return (
      <PropostaHistorico
        open={openPropostaHistorico}
        onClose={() => setOpenPropostaHistorico(false)}
        historico={historicoLista}
      />
    );
  }, [openPropostaHistorico, historicoLista]);


  useEffect(() => {
    if (!id || !Array.isArray(propostaData)) return;
    const idx = propostaData.findIndex((p) => String(p.propostaId) === id);
    if (idx >= 0) {
      setValue1(idx);
    }
  }, [id, propostaData]);


  const proposta = propostaData?.find((p) => String(p.propostaId) === id);
  const mostrarBotaoContrato =
    Array.isArray(proposta?.listPropostaItem) &&
    proposta.listPropostaItem.some((item) => item?.statusItem === "gan") &&
    initialStatus === "adj" &&
    (proposta?.contratoLicitacao?.contratoStatusId === undefined || proposta?.contratoLicitacao?.contratoStatusId === null || proposta?.contratoLicitacao?.contratoStatusId === "");
  const mostrarBotaoAtualizarContrato =
    proposta?.contratoLicitacao.contratoStatusId == 'PendenteAprovacao';



  const [value, setValue1] = useState(initialTab);
  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue1(newValue);
    {
      {
        const { formData, prdItens } = PropostaTypesUtils.loadDataForm(
          propostaData[newValue],
          modalidades,
          signatários,
          analistas,
          dadosbancarios
        );

        reset(formData);
        setProductItems(prdItens);
      };
    }
  };

  useEffect(() => {
    updateTotal();
  }, [productItems]);


  const propostalistArray = Array.isArray(propostaData) ? propostaData : propostaData ? [propostaData] : [];
  const dialog = useDialogConfirm<{ index: number }>();

  const [timbrado, setTimbrado] = useState(true);
  const fetchHtmlFromAPI = async (propostaId: number, timbrado: boolean) => {
    const response = await PropostaService.fetchHtmlFromAPI(propostaId, timbrado);
    const html = await response.toString();
    return html;
  };


  function handleShowHistorico() {
    if (id) {
      fetchHistorico().then(() => {
        setOpenPropostaHistorico(true);
      });
    } else {
      setOpenPropostaHistorico(true);
      setHistoricoLista([]);
    }
  }

  const handleVisualizar = async (propostaId: number) => {
    try {
      const html = await fetchHtmlFromAPI(propostaId, timbrado);
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error) {
      console.error('Erro ao visualizar proposta:', error);
    }
  };

  const handleDownload = async (propostaId: number) => {
    try {
      const html = await fetchHtmlFromAPI(propostaId, timbrado);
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

  function onSubmit(data: PropostaFormData) {
    if (productItems.length > 0) {
      if (0 === 0) {
        const payload = PropostaTypesUtils.toSaveApi(
          data,
          productItems
        );
        PropostaService.create(payload)
          .then((response) => {
            if (response.propostaId != null) {
              toast.success('Salvo com sucesso!');
              refetchChecklistData();
              if (statusProcesso) {
                const raw = statusProcesso?.value ?? statusProcesso;
                const status = typeof raw === "string" ? raw : "";
                setCamposLiberados(getCamposLiberados(status));
              }

            } else {
              toast.error('Algo impediu de salvar o registro!');
            }
            return response;
          })
          .catch(({ response }) => {
            if (response?.data) {

              if (response?.data) {
                const apiErrors = response.data as { field: string; message: string }[];
                applyApiErrors<PropostaFormData>(apiErrors, setError);
                applyApiErrorsForGrid(apiErrors, setErrosNaGrid);
              }

              let messages: string[] = [];
              // Se vier como string única com "\n"
              if (typeof response.data.error === "string") {
                messages = response.data.error
                  .split("\n")
                  .map((msg: string) => msg.trim())
                  .filter((msg: string) => msg.length > 0); // remove vazios
              }

              // Se também quiser exibir o "message" do backend
              if (response.data.message) {
                messages.unshift(response.data.message);
              }

              if (messages.length > 0) {
                toast.error(() => (
                  <Stack>
                    {messages.map((msg, idx) => (
                      <Typography key={idx} fontSize="0.8rem">
                        {msg}
                      </Typography>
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


  function atualizarContrato(data: PropostaFormData) {
    if (productItems.length > 0) {
      if (0 === 0) {
        const payload = PropostaTypesUtils.toSaveApi(
          data,
          productItems
        );
        PropostaService.atualizarContrato(payload)
          .then((response) => {
            if (response == "") {
              toast.success('Salvo com sucesso!');
              refetchChecklistData();
              if (statusProcesso) {
                const raw = statusProcesso?.value ?? statusProcesso;
                const status = typeof raw === "string" ? raw : "";
                setCamposLiberados(getCamposLiberados(status));
              }

            } else {
              toast.error('Algo impediu de salvar o registro!');
            }
            return response;
          })
          .catch(({ response }) => {
            if (response?.data) {

              if (response?.data) {
                const apiErrors = response.data as { field: string; message: string }[];
                applyApiErrors<PropostaFormData>(apiErrors, setError);
                applyApiErrorsForGrid(apiErrors, setErrosNaGrid);
              }

              let messages: string[] = [];
              // Se vier como string única com "\n"
              if (typeof response.data.error === "string") {
                messages = response.data.error
                  .split("\n")
                  .map((msg: string) => msg.trim())
                  .filter((msg: string) => msg.length > 0); // remove vazios
              }

              // Se também quiser exibir o "message" do backend
              if (response.data.message) {
                messages.unshift(response.data.message);
              }

              if (messages.length > 0) {
                toast.error(() => (
                  <Stack>
                    {messages.map((msg, idx) => (
                      <Typography key={idx} fontSize="0.8rem">
                        {msg}
                      </Typography>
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




  function handleNewItem(item: any) {
    if (item) {
      const itemSequencia = productItems.find((i) => i.propostaId === item.propostaId && i.sequencia === item.sequencia);
      setSelectedItem(itemSequencia);
      setOpenFormItem(true);
    }
  }

  function handleNewItemConcorrente(item: any) {
    if (item) {
      const itemSequencia = productItems.find((i) => i.propostaId === item.propostaId && i.sequencia === item.sequencia);
      setSelectedSequencialEdital(itemSequencia);
      setOpenFormConcorrente(true);
    }
  }

  const handleCloseModalConcorrentes = () => {
    setOpenFormConcorrente(false);
    setSelectedSequencialEdital(null);
    refetchChecklistData();
  };

  function handleNewItemContrato(checkListId: string) {
    if (checkListId) {
      setSelectedItemContrato(checkListId);
      setOpenFormItemContrato(true);
    }
  }

  const handleCloseModalContrato = () => {
    setOpenFormItemContrato(false);
    setSelectedItemContrato(null);
    refetchChecklistData();
  };


  function updateTotal() {
    const newTotal = productItems.reduce(
      (acc, item) => acc + item.valorTotalItem,
      0
    );

    setTotal(newTotal);
  }

  function processLineBeforeUpdating(
    row: PropostaItemFormData,
    index: number
  ): PropostaItemFormData {


    let valorTotalItem = 0;
    let qtdeEdital = Number(row.qtdeEdital ?? 0);
    let valorUnitOfertado = Number(row.valorUnitOfertado ?? 0);
    valorTotalItem = qtdeEdital * valorUnitOfertado;

    return {
      ...row,
      valorTotalItem
    };
  }

  const handleCloseModal = () => {
    setOpenFormItem(false);
    setSelectedItem(null);
  };

  const handleSaveItem = (
    itemId: number,
    valores: { precoUnitMinimo: number; valorInicial: number; valorFinal: number }
  ) => {
    setProductItems((prev) =>
      prev.map((item) =>
        item.sequencia === itemId ? { ...item, ...valores } : item
      )
    );
    handleCloseModal();
  };

  function applyApiErrors<T extends Record<string, any>>(
    errors: { field?: string; message?: string }[] | null | undefined,
    setError: (name: keyof T, error: { type: string; message: string }) => void
  ) {
    const list = Array.isArray(errors) ? errors : errors ? [errors] : [];

    list.forEach(({ field, message }) => {
      if (!field) return;
      const camel = field.charAt(0).toLowerCase() + field.slice(1);
      setError(camel as keyof T, {
        type: "api",
        message: (message ?? "").toLowerCase(),
      });
    });
  }

  function applyApiErrorsForGrid(
    errors: { field?: string; message?: string }[] | null | undefined,
    setGridErrors: React.Dispatch<React.SetStateAction<GridErrors>>,
    rows?: any[]
  ) {
    const list = Array.isArray(errors) ? errors : errors ? [errors] : [];
    const toastMessages: string[] = [];
    const gridErrors: GridErrors = {};


    const schemaFields: string[] = Array.isArray(rows) && rows.length > 0 ? Object.keys(rows[0]) : [];

    const lower = (s: string) => s.toLowerCase();
    const lowerFirst = (s: string) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
    const toCamelFromSeparators = (s: string) => {
      if (!s) return s;
      const parts = s.split(/[_\-\s]+/).filter(Boolean);
      return parts
        .map((p, i) => (i === 0 ? p.toLowerCase() : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()))
        .join("");
    };

    const unique = (arr: string[]) => Array.from(new Set(arr));

    function buildCandidates(raw: string) {
      if (!raw) return [];
      const candidates = [
        raw,
        raw.toUpperCase(),
        raw.toLowerCase(),
        lowerFirst(raw),
        toCamelFromSeparators(raw),
        raw.charAt(0).toLowerCase() + raw.slice(1),
      ];
      return unique(candidates);
    }

    function findFieldName(rawFieldName: string) {
      if (!rawFieldName) return rawFieldName;


      if (schemaFields.length > 0) {
        const normalized = lower(rawFieldName);


        const direct = schemaFields.find((f) => lower(f) === normalized);
        if (direct) return direct;


        const candidates = buildCandidates(rawFieldName);
        for (const c of candidates) {
          const found = schemaFields.find((f) => f === c);
          if (found) return found;
        }
        const partial = schemaFields.find((f) => lower(f).includes(normalized) || normalized.includes(lower(f)));
        if (partial) return partial;
        return rawFieldName === rawFieldName.toUpperCase() ? rawFieldName : lowerFirst(rawFieldName);
      }
      return rawFieldName === rawFieldName.toUpperCase() ? rawFieldName : lowerFirst(rawFieldName);
    }

    list.forEach(({ field, message }) => {
      if (!field) return;


      const match = field.match(/ListPropostaItem\[(\d+)\]\.(.+)/i);
      if (!match) return;

      const rowIndex = parseInt(match[1], 10);
      const rawFieldName = match[2];

      const fieldName = findFieldName(rawFieldName);

      gridErrors[rowIndex] = {
        ...(gridErrors[rowIndex] ?? {}),
        [fieldName]: message ?? `Preencha o campo ${fieldName}.`,
      };

      toastMessages.push(message ?? `Preencha o campo ${fieldName}.`);
    });

    setGridErrors(gridErrors);

    if (toastMessages.length > 0) {

      toast.error(
        <div>
          {toastMessages.map((msg, i) => (
            <div key={i}>{msg}</div>
          ))}
        </div>
      );
    }
  }

  function getTableColumns() {
    const columns: AgColDef<PropostaItemFormData, any>[] = [
      { field: "sequencEdital", headerName: "Seq." },
      { field: "itemId", headerName: "item Id" },
      { field: "itemNome", headerName: "Produto" },
      {
        field: "licitLab",
        headerName: "Licit. Lab",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems,
          );
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);

          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input  {...inputProps} disabled={disabledFields.licitLab ?? false} />
            </Box>
          );
        },
      },
      {
        field: "principioAtivo",
        headerName: "Princípio Ativo",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);

          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.principioAtivo ?? false} />
            </Box>
          );
        },
      },
      {
        field: "EAN",
        headerName: "EAN",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);
          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.ean ?? false} />
            </Box>
          );
        },
      },
      {
        field: "RMS",
        headerName: "RMS",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);

          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.rms ?? false} />
            </Box>
          );
        },
      },
      {
        field: "codGGREM",
        headerName: "Cod. GGREM",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);
          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.codGGREM ?? false} />
            </Box>
          );
        },
      },
      {
        field: "validade",
        headerName: "Validade",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);
          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.validade ?? false} />
            </Box>
          );
        },
      },
      {
        field: "procedencia",
        headerName: "Procedência",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);
          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps}
                {...inputProps} disabled={disabledFields.procedencia ?? false}
              />
            </Box>
          );
        },
      },
      {
        field: "fabricante",
        headerName: "Fabricante",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);

          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.fabricante ?? false} />
            </Box>
          );
        },
      },
      {
        field: "unidade",
        headerName: "Unidade Medida",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const inputProps = useCellInputWithDebounce<PropostaItemFormData>(
            "string",
            params,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);

          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <Input error={hasError} {...inputProps} disabled={disabledFields.unidade ?? false} />
            </Box>
          );
        },
      },
      { field: "qtdePorEmbalagem", headerName: "Qtde/ Embalagem" },
      { field: "qtdeEdital", headerName: "Qtde Edital" },
      {
        field: "valorUnitOfertado",
        headerName: "Valor Unitário",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
            colDef: { field },
            data
          } = params;
          const { value, ...inputProps } = useCellInputWithDebounce<PropostaItemFormData>(
            "number",
            params,
            setProductItems,
            processLineBeforeUpdating
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.[field!]);
          const originalItem = initialProductItems.find(item => item.propostaId === data.propostaId && item.sequencia === data.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(data);
          return (
            <Box height="100%" display="flex" justifyContent="center" alignItems="center">
              <InputNumber
                error={hasError}
                min={0}
                maxLength={18}
                decimalScale={2}
                value={value as number}
                disabled={disabledFields.valorUnitOfertado ?? false}
                {...inputProps}
              />
            </Box>
          );
        },
      },
      { field: "valorTotalItem", headerName: "Valor Total", cellRenderer: ({ data: row }) => formatCurrency(row.valorTotalItem) },
      {
        field: "statusItem",
        minWidth: 110,
        headerName: "Status",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {

          const inputProps = useCellSelectOnChange<PropostaItemFormData>(
            row!,
            "statusItem",
            rowIndex,
            OPTIONS_PROPOSTA_ITEM,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.["statusItem"]);
          const originalItem = initialProductItems.find(item => item.propostaId === row.propostaId && item.sequencia === row.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(row);
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
            >
              <Select error={hasError} {...inputProps} disabled={disabledFields.statusItem ?? false} fullWidth />
            </Box>
          );
        },
      },

      {
        field: "resultado",
        minWidth: 110,
        headerName: "Resultado",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellSelectOnChange<PropostaItemFormData>(
            row!,
            "resultado",
            rowIndex,
            OPTIONS_PROPOSTA_ITEM_RESULTADO,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.["resultado"]);
          const originalItem = initialProductItems.find(item => item.propostaId === row.propostaId && item.sequencia === row.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(row);
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
            >
              <Select error={hasError} {...inputProps} disabled={disabledFields.resultado ?? false} fullWidth />
            </Box>
          );
        },
      },

      {
        field: "statusLab",
        minWidth: 110,
        headerName: "status Lab.",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          const inputProps = useCellSelectOnChange<PropostaItemFormData>(
            row!,
            "statusLab",
            rowIndex,
            OPTIONS_PROPOSTA_SATATUS_LAB,
            setProductItems
          );
          const hasError = Boolean(errosNaGrid[rowIndex]?.["statusLab"]);
          const originalItem = initialProductItems.find(item => item.propostaId === row.propostaId && item.sequencia === row.sequencia);
          const disabledFields = originalItem ? getDisabledFields(originalItem) : getDisabledFields(row);
          return (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
            >
              <Select error={hasError} {...inputProps} disabled={disabledFields.statusLab ?? false} fullWidth />
            </Box>
          );
        },
      },
      {
        field: "itemId",
        headerName: "",
        maxWidth: 50,
        cellRenderer: ({ data: row, node: { rowIndex } }): React.JSX.Element => (
          <Stack direction="row" alignItems="center" justifyContent="center" height="100%">
            <IconButton disabled={initialStatus === "per"}>
              <MdAddBox onClick={() => handleNewItem(row)} />
            </IconButton>
          </Stack>
        ),
      },

      {
        field: "itemId",
        headerName: "Concorrentes",
        minWidth: 180,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack
            direction="row"
            justifyContent="flex-start"
            sx={{
              fontSize: 12,
              cursor: "default",
            }}
          >
            <Button variant="outlined" color="primary" disabled={initialStatus === "per"} onClick={() => handleNewItemConcorrente(row)}>
              {row?.listConcorrentes?.length} Concorrentes
            </Button>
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
              href='/proposta/novo'
              variant='contained'
              color='primary'
            >
              Nova Proposta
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
          {propostalistArray?.map((p, index) => (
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
        {propostalistArray?.map((p, index) => (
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
                              <Stack direction="column" gap={5} alignItems="flex-start" mt={2} sx={{ fontSize: 12 }}>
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
                              name="statusProcesso"
                              label="Status do Processo"
                              options={OPTIONS_STATUS}
                            />
                          </Grid>
                          <Grid
                            justifyContent={'flex-end'}
                            size={{
                              lg: 6,
                              md: 6,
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

                                  {mostrarBotaoContrato && (
                                    <Button variant='contained' color='primary' onClick={() => handleNewItemContrato(id)} >
                                      Gerar Contrato
                                    </Button>
                                  )}

                                  {mostrarBotaoAtualizarContrato && (
                                    <Button variant='contained' color='primary' onClick={handleSubmit((data) => atualizarContrato(data))} >
                                      Atualizar Contrato
                                    </Button>
                                  )}

                                  {id && (
                                    <Button variant='contained' color='primary' onClick={() => handleShowHistorico()}>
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
                                <Card height={242}>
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
                                      <InputControl control={control} label="Responsável Captação" name="responsCaptacao" disabled />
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
                                          <InputControl control={control} label="CNPJ" name="empresaCnpj" disabled />
                                          <InputControl control={control} label="I.E." name="empresaIe" disabled={!camposLiberados.includes("empresaIe")} />
                                          <InputControl control={control} label="Razão Social" name="empresaRazaoSocial" disabled />
                                          <AutocompleteControl control={control} label="Dados Bancários" name="empresaDadosBancarios" options={dadosbancarios} disabled={!camposLiberados.includes("empresaDadosBancarios")} loading={loadingdadosbancarios} />

                                        </Grid>
                                        {/* Coluna 2 */}
                                        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                          <InputControl control={control} label="Telefone" name="empresaTelefone" disabled={!camposLiberados.includes("empresaTelefone")} />
                                          <InputControl control={control} label="Email" name="empresaEmail" disabled={!camposLiberados.includes("empresaEmail")} />
                                          <InputControl control={control} label="Endereço" name="empresaEndereco" disabled={!camposLiberados.includes("empresaEndereco")} />

                                          <Input label="Informações da loja" value={`Loja ${estabelecimentoId ?? ''} - ${empresaUF ?? ''}`} disabled sx={{ width: '100%' }} />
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
                                          name="empresaObs"
                                          multiline
                                          minRows={3}
                                        />
                                      </Grid>
                                    </Card>
                                  </Stack>
                                  <Card>
                                    <InputControl control={control} label="Validade do Produto" name="validadeProduto" disabled={!camposLiberados.includes("validadeProduto")} multiline minRows={1} />
                                  </Card>
                                  <Card>
                                    <Grid size={{ lg: 12, md: 12, xs: 12 }}>
                                      <InputControl control={control} label="Link da Pasta" name="pathArquivos" />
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
                                    <Grid size={{ lg: 4, md: 4, xs: 8 }}>
                                      <InputControl control={control} label="Edital" name="edital" disabled />
                                      <InputControl control={control} label="Processo" name="processo" disabled />
                                      <Controller
                                        name="orgaoAcaoJudicial"
                                        control={control}
                                        render={({ field }) => (
                                          <FormControlLabel
                                            control={
                                              <Checkbox
                                                {...field}
                                                checked={field.value || false}
                                                disabled={!camposLiberados.includes("orgaoAcaoJudicial")}
                                              />
                                            }
                                            label="Ação Judicial"
                                          />
                                        )}
                                      /> <br />
                                      <Controller
                                        name="orgaoTimbrado"
                                        control={control}
                                        render={({ field }) => (
                                          <FormControlLabel
                                            control={
                                              <Checkbox
                                                {...field}
                                                checked={field.value || false}
                                                disabled={!camposLiberados.includes("orgaoTimbrado")}
                                              />
                                            }
                                            label="Timbrado"
                                          />
                                        )}
                                      />
                                    </Grid>
                                    {/* Coluna 2 */}
                                    <Grid size={{ lg: 8, md: 8, xs: 12 }}>
                                      <AutocompleteControl control={control} label="Signatário" name="orgaoSignatario" options={signatários} disabled={!camposLiberados.includes("orgaoSignatario")} />
                                      <AutocompleteControl control={control} label="Analista Responsável" name="analistaResponsavel" options={analistas} disabled={!camposLiberados.includes("analistaResponsavel")} sx={{ ' .MuiFormHelperText-root': { fontSize: '0.5rem' } }} />
                                      <InputControl control={control} label="Portal Pago" name="portalPago" disabled={!camposLiberados.includes("dataLiberacaoContrato")} />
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
                                        <InputDateControl control={control} label="Data da Proposta" name="dataProposta" disabled={!camposLiberados.includes("dataProposta")} />
                                        <InputDateControl control={control} label="Data da Sessão" name="dataSessao" disabled />
                                        <InputDateControl control={control} label="Data da Retomada" name="dataRetomada" disabled={!camposLiberados.includes("dataRetomada")} />
                                        <InputDateControl control={control} label="Data de Adjudicação" name="dataAdjudicacao" disabled={!camposLiberados.includes("dataAdjudicacao")} />
                                        <InputDateControl control={control} label="Data Homologação" name="dataHomologacao" disabled={!camposLiberados.includes("dataHomologacao")} />
                                        <InputDateControl control={control} label="Data Liberação do Contrato" name="dataLiberacaoContrato" disabled={!camposLiberados.includes("dataLiberacaoContrato")} />
                                      </Grid>
                                      {/* Coluna 2 */}
                                      <Grid size={{ lg: 6, md: 6, xs: 12 }}>
                                        <InputControl control={control} label="Local de Entrega" name="localEntrega" disabled={!camposLiberados.includes("localEntrega")} />
                                        <InputControl control={control} label="Vigência de Contrato" name="vigenciaContrato" disabled={!camposLiberados.includes("vigenciaContrato")} />
                                        <InputControl control={control} label="Validade Proposta" name="validadeProposta" disabled={!camposLiberados.includes("validadeProposta")} />
                                        <InputControl control={control} label="PrazoEntrega" name="prazoEntrega" disabled={!camposLiberados.includes("prazoEntrega")} />
                                        <InputControl control={control} label="PrazoPagamento" name="prazoPagamento" disabled={!camposLiberados.includes("prazoPagamento")} />
                                        <InputControl control={control} label="Frete" name="frete" disabled={!camposLiberados.includes("frete")} />
                                      </Grid>
                                    </Grid>
                                  </Card>
                                  <Card height={210}>
                                    <InputControl control={control} label="Declarações" name="declaracoes" multiline minRows={5} sx={{ "& .MuiInputBase-root": { height: 160, overflow: "auto" } }} />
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
                          <AgTable<PropostaItemFormData>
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
      {renderedModalPropostaHistorico}
      <PropostaNewItemForm
        open={openFormItem}
        item={selectedItemId}
        onSave={handleSaveItem}
        onClose={handleCloseModal}
      />
      <PropostaNewItemFormConcorrente
        open={openFormConcorrente}
        item={selectedSequencialEdital}
        onClose={handleCloseModalConcorrentes}
      />
      <ContratoGeradorForm open={openFormItemContrato} item={id} onSave={handleNewItemContrato} onClose={handleCloseModalContrato} />
    </>
  );
}
