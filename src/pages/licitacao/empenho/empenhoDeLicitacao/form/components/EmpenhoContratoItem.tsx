import { Grid2 as Grid, IconButton, Stack } from '@mui/material'
import {
  AgColDef,
  AgTable,
  Button,
  CardFilter,
  InputControl,
  InputNumberControl,
  Modal,
  SelectControl,
} from 'gruposc-ui'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FcCheckmark } from 'react-icons/fc'
import AutoSizer from 'react-virtualized-auto-sizer'
import EmpenhosService from '../../../services/EmpenhosService'
import {
  DataEmpenhoList,
  EmpenhosContratoItemApiList,
} from '../../../types/EmpenhosContratoItemTypes'
import { toast } from 'react-toastify'
import { de } from 'zod/v4/locales'

interface EmpenhoContratoItemProps {
  item: EmpenhosContratoItemApiList;
  onClose: () => void;
  dataEmpenhoList?: DataEmpenhoList;
  onAddItems?: (items: any[]) => void;
}

const defaultFilters: any = {};

export function EmpenhoContratoItem({
  item,
  onClose,
  dataEmpenhoList,
  onAddItems,
}: EmpenhoContratoItemProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [selectedRows, setSelectedRows] = useState<EmpenhosContratoItemApiList[]>([]);

  const [filters, setFilters] = useState(defaultFilters);

  const { control, handleSubmit, reset, watch, getValues } = useForm({
    defaultValues: defaultFilters,
  });

  useEffect(() => {
    if (dataEmpenhoList) {
      setCurrentPage(1);
      setData([]);
      setCount(0);
      handleGetSelecionarItensEmpenho(1)
    }
  }, [dataEmpenhoList?.contratoLicitacaoId]);


  async function handleGetSelecionarItensEmpenho(page: number) {
    setLoadingData(true);
    try {
      if (!dataEmpenhoList) {
        console.warn('dataEmpenhoList ausente para /selecionar-itens-empenho');
        setLoadingData(false);
        return;
      }

      const params = {
        clienteId: Number(dataEmpenhoList.clienteId),
        estabelecimentoId: String(dataEmpenhoList.estabelecimentoId),
        contratoLicitacaoSeq: Number(dataEmpenhoList.contratoLicitacaoSeq),
        contratoLicitacaoId: String(dataEmpenhoList.contratoLicitacaoId),
        itemId: getValues('itemCodigo') || undefined,
        itemDescricao: getValues('itemDescricao') || undefined,
        pageNumber: Math.max(page - 1, 0),
        pageSize,
      };

      const resp = await EmpenhosService.selecionarItensDoEmpenho(params);

      const raw = Array.isArray(resp?.data) ? resp.data : [];
      const hasNextPage = resp?.hasNextPage ?? (raw.length === pageSize);

      const rows: EmpenhosContratoItemApiList[] = raw.map((r: any) => ({
        itemId: String(r.itemId ?? ''),
        itemDescricao: r.itemDescricao ?? '',
        fabricanteNome: r.fabricanteNome ?? '',
        itemQuantidade: Number(r.itemQuantidade ?? 0),
        itemValorNegociado: Number(r.itemValorNegociado ?? 0),
        itemPrecoFabrica: Number(r.itemPrecoFabrica ?? 0),
        precoCompra: Number(r.precoCompra ?? 0),
        itemSaldoContrato: Number(r.itemSaldoContrato ?? 0),
        contratoLicitacaoId: String(dataEmpenhoList.contratoLicitacaoId),
        clienteId: Number(dataEmpenhoList.clienteId),
        estabelecimentoId: String(dataEmpenhoList.estabelecimentoId),
        fabricanteId: String(r.fabricanteId ?? ''),
        itemValorDesconto: Number(r.itemValorDesconto ?? 0),
        itemValorDescontoCAP: Number(r.itemValorDescontoCAP ?? 0),
        contratoLicitacaoSeq: Number(dataEmpenhoList.contratoLicitacaoSeq),
        licitLab: r.licitLab ?? null,
        statusLab: r.statusLab ?? null,
        sequencEdital: r.sequencEdital ?? null,
        itemRefrigerado: !!r.itemRefrigerado,
        itemControlado: !!r.itemControlado,
        vinculado: !!r.vinculado,
        gravado: !!r.gravado,
        itemQuantidadeFaturada: Number(r.itemQuantidadeFaturada ?? 0),
        itemQuantidadeVinculada: Number(r.itemQuantidadeVinculada ?? 0),
        notaFiscalDevolucao: r.notaFiscalDevolucao ?? '',
        enderecoEntrega: r.enderecoDeEntrega ?? [],

      }));

      const newData = page > currentPage ? [...data, ...rows] : rows;

      let newCount = 0;
      if (hasNextPage) newCount = pageSize * page + 1;
      else newCount = page <= 1 ? rows.length : (page - 1) * pageSize + rows.length;

      setCurrentPage(page);
      setData(newData);
      setCount(newCount);
    } catch (e) {
      console.log('erro handleGetSelecionarItensEmpenho', e);
    } finally {
      setLoadingData(false);
    }
  }


  function handleClose() {
    onClose?.();
  }

function buildItemForParent(row: any) {
  const qtd = getValues(`rows.${row.itemId}.itemQuantidade`);
  const valor = getValues(`rows.${row.itemId}.itemValorNegociado`);
  const endVal = getValues(`rows.${row.itemId}.enderecoEntrega`);
  const nfDevolucao = getValues(`rows.${row.itemId}.notaFiscalDevolucao`) ?? '';

  if (!qtd || !valor || !endVal) {
    throw new Error("Preencha quantidade, valor e endereço do item!");
  }

    let endFromForm: any = null;
    if (typeof endVal === 'string') {
      try { endFromForm = JSON.parse(endVal); } catch { }
    } else if (endVal && typeof endVal === 'object') {
      endFromForm = endVal;
    }

  const end = normalizeEndereco(endFromForm);

  return {
    contratoLicitacaoId: String(dataEmpenhoList.contratoLicitacaoId),
    clienteId: Number(dataEmpenhoList.clienteId),
    estabelecimentoId: String(dataEmpenhoList.estabelecimentoId),
    contratoLicitacaoSeq: Number(dataEmpenhoList.contratoLicitacaoSeq),
    empenhoCodigoId: String(dataEmpenhoList.empenhoCodigoId),
    tipoPedidoId: String(dataEmpenhoList.tipoPedidoId),
    clienteIdFaturamento: Number(dataEmpenhoList.clienteIdFaturamento ?? 0),

    itemId: String(row.itemId),
    tipoEnderecoId: end?.tipoEnderecoId,
    clienteEnderecoSeq: Number(end?.clienteEnderecoSeq),
    enderecoEntregaDescricao: end?.descricao,
    saldoContrato: Number(row.itemSaldoContrato),

    empenhoGradeSeq: 0,
    empenhoItemQtd: Number(qtd),
    empenhoItemQtdeValor: Number(qtd) * Number(valor),
    empenhoStatusId: String(dataEmpenhoList.contratoStatusId ?? ''),
    usuarioIdAprovacao: String(dataEmpenhoList.usuarioId ?? 'ADMIN'),

    empenhoMotivoAprovacao: '',
    empenhoDataAprovacao: new Date().toISOString(),
    empenhoItemValidado: true,
    ordemCompraNumero: '',
    ordemCompraData: null,
    ordemCompraUsuarioId: '',
    ordemCompraGerada: false,
    empenhoSituacao: '',
    aproFinUsuarioIdAprovacao: '',
    aproFinMotivoAprovacao: '',
    aproFinDataAprovacao: null,
    empenhoItemTravado: false,

    nfDevolucao,
    precoCompra: Number(row.precoCompra ?? 0),
    descontoCap: Number(row.itemValorDescontoCAP ?? 0),
    itemValorNegociado: Number(valor),

    descricao: row.itemDescricao,
    valorUnitario: Number(valor),


  };
}


  function normalizeEndereco(e: any) {
    if (!e) return null;

    const tipoEnderecoId =
      e.tipoEnderecoId ?? e.tipoEndereco ?? e.tipoEnderecoCodigo ?? e.tipoEnderecoDescricao ?? null;

    const clienteEnderecoSeq =
      e.clienteEnderecoSeq ?? e.clienteEnderecoId ?? e.enderecoSeq ?? e.gradeSeq ?? null;

    const descricao = e.descricao ?? e.enderecoDescricao ?? e.nome ?? '';

    const estabelecimentoId = e.estabelecimentoId ?? e.cdEstabelecimento ?? e.cd ?? null;

    return { tipoEnderecoId, clienteEnderecoSeq, descricao, estabelecimentoId };
  }





  function getTableColumns() {
    const columns: AgColDef<EmpenhosContratoItemApiList>[] = [
      {
        checkboxSelection: true,
        headerCheckboxSelection: true,
        field: 'itemId',
        headerName: '',
        maxWidth: 50,
        minWidth: 50,
      },
      { field: 'itemId', headerName: 'Código' },
      { field: 'itemDescricao', headerName: 'Descrição', minWidth: 200 },
      { field: 'fabricanteNome', headerName: 'Fabricante', minWidth: 150 },

      {
        field: 'itemQuantidade',
        headerName: 'Qtd',
        minWidth: 150,
        cellRenderer: ({ data }) => (
          <InputControl
            control={control}
            name={`rows.${data.itemId}.itemQuantidade`}
          />
        ),
      },
      { field: 'itemQuantidade', headerName: 'Qtd (origem)', minWidth: 150 },

      { field: 'itemSaldoContrato', headerName: 'Saldo' },

      {
        field: 'itemValorNegociado',
        headerName: 'Valor',
        minWidth: 150,
        cellRenderer: ({ data }) => (
          <InputNumberControl
            control={control}
            name={`rows.${data.itemId}.itemValorNegociado`} // ←
          />
        ),
      },

      {
        field: 'itemPrecoFabrica',
        headerName: 'Preço Fábrica',
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value ?? 0),
      },
      {
        field: 'precoCompra',
        headerName: 'Preço Compra',
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value ?? 0),
      },

      {
        field: 'notaFiscalDevolucao',
        headerName: 'NF Devolução',
        minWidth: 150,
        cellRenderer: ({ data }) => (
          <InputControl
            control={control}
            name={`rows.${data.itemId}.notaFiscalDevolucao`}
          />
        ),
      },
      {
        field: 'enderecoEntrega',
        headerName: 'Entrega',
        minWidth: 150,
        cellRenderer: ({ data }) => {
          const options = (data.enderecoEntrega || []).map((endereco: any) => ({
            value: JSON.stringify({
              estabelecimentoId: endereco.estabelecimentoId ?? null,
              descricao: endereco.descricao ?? endereco.enderecoDescricao ?? endereco.nome ?? '',
              tipoEnderecoId: endereco.tipoEnderecoId ?? "string",
              clienteEnderecoSeq: endereco.clienteEnderecoSeq ?? 0,
            }),
            label: endereco.descricao || endereco.enderecoDescricao || endereco.nome || 'Endereço',
          }));

          return (
            <SelectControl
              control={control}
              name={`rows.${data.itemId}.enderecoEntrega`}
              options={options}
            />
          );
        },
      },



      {
        field: 'actions',
        headerName: '',
        cellRenderer: ({ data }) => (
          <IconButton onClick={() => handleConfirmRow(data)}>
            <FcCheckmark />
          </IconButton>
        ),
      },
    ];

    return columns;
  }

  function handleSearch(formData: any) {
    setCurrentPage(1);
    setData([]);
    setCount(0);
    setFilters(formData);
    handleGetSelecionarItensEmpenho(1);
  }

  function handleClear() {
    reset({
      ...getValues(),
      itemCodigo: '',
      itemDescricao: '',
    });

    setFilters({
      ...filters,
      itemCodigo: '',
      itemDescricao: '',
    });

    setData([]);
    setCount(0);
    handleGetSelecionarItensEmpenho(1);
  }

  function handleConfirmRow(row: any) {
    try {
      console.log('Confirmando item:', row);
      const toAdd = buildItemForParent(row);
      console.log('Item formatado para adicionar:', toAdd);
      onAddItems?.([toAdd]);
      onClose?.();
    } catch (e: any) {
      toast.error(e.message);
    }
  }

  // function handleAddAll() {
  //   const added: any[] = [];
  //   let firstError: string | null = null;

  //   data.forEach((row: any) => {
  //     try {
  //       const item = buildItemForParent(row);
  //       added.push(item);
  //     } catch (e: any) {
  //       if (!firstError) firstError = e.message;
  //     }
  //   });

  //   if (!added.length) {
  //     toast.error(firstError ?? 'Preencha os campos obrigatórios para ao menos um item.');
  //     return;
  //   }

  //   onAddItems?.(added);
  //   onClose?.();
  // }

  function handleAddSelected() {
    if (!selectedRows.length) {
      toast.error('Selecione ao menos um item para adicionar.');
      return;
    }

    const added: any[] = [];
    let firstError: string | null = null;

    selectedRows.forEach((row: any) => {
      try {
        const item = buildItemForParent(row);
        added.push(item);
      } catch (e: any) {
        if (!firstError) firstError = e.message;
      }
    });

    if (!added.length) {
      toast.error(firstError ?? 'Preencha os campos obrigatórios nos itens selecionados.');
      return;
    }

    onAddItems?.(added);
    onClose?.();
  }



  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            name='itemCodigo'
            label='Código'
            size='small'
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
            name='itemDescricao'
            label='Descrição'
            size='small'
          />
        </Grid>
      </Grid>
    );
  }

  function renderAdditionalButtonsRigth() {
    return [
      <Button
        key="add"
        variant='outlined'
        color='primary'
        onClick={handleAddSelected}
        startIcon={<FcCheckmark />}
      >
        Adicionar
      </Button>,
    ];
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Historico'
      open={item !== null}
      onClose={handleClose}
      actions={renderAdditionalButtonsRigth()}
    >
      <Stack style={{ flexGrow: 1, height: '100%' }} gap='16px'>
        <CardFilter
          title=''
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderSingleFilter()}
        />
        <Stack style={{ flexGrow: 1 }}>
          <AutoSizer>
            {({ width, height }) => (
              <AgTable<EmpenhosContratoItemApiList>
                columnDefs={getTableColumns()}
                rowData={data ?? []}
                totalCount={count}
                paginationType='infinite'
                onGetData={handleGetSelecionarItensEmpenho}
                pageSize={pageSize}
                page={currentPage}
                autoFireFirstTime={true}
                height={height}
                minHeight={height}
                width={width}
                loading={loadingData}
                gridOptions={{
                  rowSelection: 'multiple',
                  suppressRowClickSelection: true,
                  getRowId: (p) => p.data.itemId,
                  onSelectionChanged: (params) => {
                    const selected = params.api.getSelectedRows() as EmpenhosContratoItemApiList[];
                    setSelectedRows(selected);
                  },
                }}

              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>
    </Modal>
  );
}
