import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgColDef,
  AgTable,
  useDialogConfirm,
  DialogConfirm,
  AsyncAutocompleteRef,
  InputDateControl,
} from 'gruposc-ui';
import AutoSizer from 'react-virtualized-auto-sizer';
import { useForm } from 'react-hook-form';
import { Chip, Grid2 as Grid, IconButton } from '@mui/material';
import { PiDownloadSimple, PiPencilSimple } from 'react-icons/pi';
import { RiAddFill } from 'react-icons/ri';
import { MdDelete } from 'react-icons/md';
import { FaCircle } from 'react-icons/fa';

import {
  ChecklistApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from "../types/ChecklistTypes";
import { ChecklistStatus } from "../constants/ChecklistConstants";
import ProdutoService from "../services/ProdutoService";
import ModalidadeService from "../services/ModalidadeService";
import FabricanteService from "../services/FabricanteService";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import ChecklistService from "../services/ChecklistService";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";
import { EstadosBrasil } from "@/globalTypes/EstadosDoBrasilConstants";
import RelatorioSimplificadoService from "../services/RelatoriosExcelService";
import { downloadBlobFile } from "@/utils/downloadBlobFile";
import { toast } from "react-toastify";

const STATUS_CHECKLIST = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const defaultFilters: Partial<ChecklistFilterForm> = {
  checkListId: "",
  edital: "",
  modalidade: [],
  dataCriacaoDe: dayjs().subtract(3, "month").format("YYYY-MM-DD"),
  dataCriacaoAte: dayjs().format("YYYY-MM-DD"),
  respCaptacao: "",
  dataAberturaDe: "",
  dataAberturaAte: "",
  respProcessos: "",
  status: [],
  razaoSocial: "",
  cnpj: "",
  uf: [],
  produto: null,
  fabricante: null,
};

export function ChecklistList() {
  useDispatchRouteChangeEvent({ data: { title: "Checklists" } });

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataChecklist, setDataChecklist] = useState([]);
  const [count, setCount] = useState(0);
  const [loadingChecklist, setLoadingChecklist] = useState(true);
  const pageSize = 50;

  const produtoAutocompleteRef = useRef<AsyncAutocompleteRef>(null);
  const fabricanteAutocompleteRef = useRef<AsyncAutocompleteRef>(null);

  useEffect(() => {
    handleGetData(1);
    setDataChecklist([]);
    setCount(0);
  }, [filters]);

  async function handleGetData(page: number) {
    setLoadingChecklist(true);

    try {
      const response = await ChecklistService.list(
        ChecklistTypesUtils.toApiFilter(filters, {
          pageNumber: page,
          pageSize,
        })
      );

      const { data: rows, hasNextPage } = response;

      let newData = [...rows];

      if (page > currentPage) {
        newData = [...dataChecklist, ...newData];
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

      setCurrentPage(page);
      setDataChecklist(newData);
      setCount(newCount);
      setLoadingChecklist(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  const { data: produtos } = useQuery<SelectOptionType[]>({
    queryKey: ["produtos"],
    queryFn: () =>
      ProdutoService.list().then((data) =>
        data.map((item) => ({ label: item.itemDescricao, value: item.itemId }))
      ),
  });

  const { data: modalidades } = useQuery<SelectOptionType[]>({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ["fabricantes"],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteId,
        }))
      ),
  });

  function handleRemoveItem(index: number) {
    dialog.handleOpen({
      index,
    });
  }

  const dialog = useDialogConfirm<{ index: number }>();

  const renderedDialogConfirmDelete = useMemo(() => {
    const description = "Você tem certeza de que deseja excluir o item?";
    return (
      <DialogConfirm
        open={dialog.open}
        title="Excluir"
        description={description}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={dialog.handleClose}
        onConfirm={() => handleOnConfirmDelete(dialog.data?.index)}
        maxWidth="xs"
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);

  async function handleOnConfirmDelete(checkListId: number) {
    try {
      await ChecklistService.delete(checkListId);
      toast.success("Item excluído com sucesso.");
      setDataChecklist((prev) =>
        prev.filter((item) => item.checkListId !== checkListId)
      );
      dialog.handleClose();
      setLoadingChecklist(false);
    } catch (error) {
      console.error("Erro ao excluir item:", error);
      toast.error("Erro ao excluir item.");
      setLoadingChecklist(false);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<ChecklistApiList>[] = [
      { field: "checkListId", headerName: "Cód. Checklist" },
      {
        field: "status",
        headerName: "Status",
        cellRenderer: ({ data: row }) => {
          const label = STATUS_CHECKLIST[row.status];
          let icon;

          if (row.status === ChecklistStatus.ini.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.lib.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-success-main)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.npa.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.neg.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-error-600)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.pro.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-success-main)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.sol.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.sus.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-error-600)"
                height="fill"
              />
            );
          }

          return (
            <Chip icon={icon} label={label} size="small" variant="outlined" />
          );
        },
      },
      { field: "clienteCNPJ", headerName: "CNPJ", minWidth: 150 },
      { field: "clienteId", headerName: "Cód. Cliente" },
      { field: "razao", headerName: "Razão Social", minWidth: 150 },
      { field: "uf", headerName: "UF" },
      { field: "icms", headerName: "ICMS %" },
      { field: "totalTitulo", headerName: "Total Títulos" },
      { field: "responsCaptacao", headerName: "Resp. Captação", minWidth: 100 },
      { field: "valorTotal", headerName: "Valor Total" },
      {
        field: "dataCriacao",
        headerName: "Data Lançamento",
        minWidth: 150,
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataCriacao).format("DD/MM/YYYY"),
      },
      {
        field: "dtAbertura",
        headerName: "Data Abertura",
        cellRenderer: ({ data: row }) =>
          dayjs(row.dtAbertura).format("DD/MM/YYYY"),
      },
      {
        field: "checkListId",
        headerName: "Actions",
        width: 120,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <Link to={`/checklist/${row.checkListId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
            <IconButton onClick={() => handleRemoveItem(row.checkListId)}>
              <MdDelete />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
  }

  function handleClear() {
    reset({ ...defaultFilters });
    produtoAutocompleteRef.current?.cleanInput();
    fabricanteAutocompleteRef.current?.cleanInput();
    setFilters(defaultFilters);
  }

  function handleSearch(data: ChecklistFilterForm) {
    setFilters(data);
  }

  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='Data de criação de'
            name='dataCriacaoDe'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='até'
            name='dataCriacaoAte'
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
            label="Código do checklist"
            name="checkListId"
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
            label="Data de abertura de"
            name="dataAberturaDe"
            type="date"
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
            label="até"
            name="dataAberturaAte"
            type="date"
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
            label="Código Edital (Pregão)"
            name="edital"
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
            label="Responsável Captação"
            name="respCaptacao"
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
            label="Responsável Processos"
            name="respProcessos"
          />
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
            label='Modalidade'
            name='modalidade'
            multiple
            options={modalidades}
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
            label='Responsável Captação'
            name='respCaptacao'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='Data de abertura de'
            name='dataAberturaDe'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='até'
            name='dataAberturaAte'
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
            label='Responsável Processos'
            name='respProcessos'
          />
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
            label='Status'
            name='status'
            multiple
            options={Object.values(ChecklistStatus)}
          />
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
            label="UF"
            name="uf"
            multiple
            options={Object.values(EstadosBrasil)}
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
            label="Cliente/Razão Social"
            name="razaoSocial"
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Cliente/CNPJ" name="cnpj" />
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
            label="Produto"
            name="produto"
            options={produtos}
            ref={produtoAutocompleteRef}
          />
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
            label="Fabricante"
            name="fabricante"
            options={fabricantes}
            ref={fabricanteAutocompleteRef}
          />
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
            label="Modalidade"
            name="modalidade"
            multiple
            options={modalidades}
          />
        </Grid>
      </Grid>
    );
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='Data de criação de'
            name='dataCriacaoDe'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label='até'
            name='dataCriacaoAte'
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
            label="Código do checklist"
            name="checkListId"
          />
        </Grid>
      </Grid>
    );
  }

  async function handleExportarRelatorio(tipo: "resumido" | "detalhado") {
    const filtros = ChecklistTypesUtils.toApiFilter(filters);

    try {
      let response;
      let fileName;

      if (tipo === "detalhado") {
        response = await ChecklistService.excelDetalhado({
          ...filtros,
          exportarComo: "Excel",
        });
        fileName = "relatorio-detalhado";
      } else {
        response = await ChecklistService.exportResumido({
          ...filtros,
          exportarComo: "Excel",
        });
        fileName = "relatorio-resumido";
      }

      downloadBlobFile(
        response as BlobPart,
        fileName,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
    } catch (e) {
      console.error("Erro ao exportar:", e);
    }
  }

  function renderHeaderButtons() {
    return (
      <>
        <Link to="/checklist/novo">
          <Button variant="contained" color="primary" startIcon={<RiAddFill />}>
            Novo
          </Button>
        </Link>
      </>
    );
  }

  function ButtonsRelatoriosExcel() {
    return (
      <>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<PiDownloadSimple />}
          onClick={() => handleExportarRelatorio("detalhado")}
        >
          Exportar Detalhado
        </Button>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<PiDownloadSimple />}
          onClick={() => handleExportarRelatorio("resumido")}
        >
          Exportar Resumido
        </Button>
      </>
    );
  }

  return (
    <Stack
      direction="column"
      flexGrow={1}
      flexBasis={0}
      gap={"14px"}
      height="100%"
    >
      <CardFilter
        title="Filtros"
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        additionalButtonsLeft={[ButtonsRelatoriosExcel()]}
        headerButtons={renderHeaderButtons()}
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
      />
      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<ChecklistApiList>
              columnDefs={getTableColumns()}
              rowData={dataChecklist}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingChecklist}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              minHeight={height}
              width={width}
            />
          )}
        </AutoSizer>
      </Stack>
      {renderedDialogConfirmDelete}
    </Stack>
  );
}
