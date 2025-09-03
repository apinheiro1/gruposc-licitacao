import { useEffect, useState } from 'react';
import { Grid2 as Grid, Stack } from '@mui/material';
import {
  AgColDef,
  AgTable,
  Button,
  CardFilter,
  InputControl,
  Modal,
} from 'gruposc-ui';
import AutoSizer from 'react-virtualized-auto-sizer';
import { useForm } from 'react-hook-form';
import NovoEmpenhosService from '../../../services/NovoEmpenhosService';

export type PedidosVinculadosParams = {
  clienteId: number;
  contratoLicitacaoSeq: number;
  clienteIdFaturamento?: number | null;
  itemId: string;
  contratoLicitacaoId: string;
  estabelecimentoId: string;
  empenhoCodigoId?: string | null;
  tipoPedidoId?: string | null;
  tipoEnderecoId?: string | null;
};

type PedidoVinculado = {
  pedidoId: string;
  estabelecimentoId: string;
  clienteRazaoSocial: string;
  pedidoItemQuantidade: number;
  usuarioNome: string;
  pedidoData: string;
  transportadoraNome: string;
  pedidoDataEntregaPrevista: string;
  pedidoSituacao: string;
  tipoEnderecoId: string;
  clienteIdFaturamento: number;
  clienteEnderecoSeq: number;
  endereco: string;
  usuarioId: string;
};

interface PedidosVinculadosModalProps {
  open: boolean;
  onClose: () => void;
  params?: PedidosVinculadosParams | null;
  titulo?: string; // opcional: exibir nome/descrição do item
}

const pageSize = 50;

export function PedidosVinculadosModal({
  open,
  onClose,
  params,
  titulo,
}: PedidosVinculadosModalProps) {
  const [data, setData] = useState<PedidoVinculado[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);

  // form para o CardFilter
  const { control, handleSubmit, reset, getValues, setValue } = useForm({
    defaultValues: {
      // display-only
      contrato: params?.contratoLicitacaoId ?? '',
      item: params?.itemId ?? '',
      fat: params?.clienteIdFaturamento ?? '',
      // filtros que a API aceita variar
      tipoEnderecoId: params?.tipoEnderecoId ?? '',
      tipoPedidoId: params?.tipoPedidoId ?? '',
      empenhoCodigoId: params?.empenhoCodigoId ?? '',
    },
  });

  // quando abre/params mudam: reseta grid e sincroniza display/filtros com params
  useEffect(() => {
    if (!open) return;
    setData([]);
    setCount(0);
    setPage(1);

    if (params) {
      setValue('contrato', params.contratoLicitacaoId ?? '');
      setValue('item', params.itemId ?? '');
      setValue('fat', params.clienteIdFaturamento ?? '');
      // inicializa filtros com o que veio em params (se existir)
      setValue('tipoEnderecoId', params.tipoEnderecoId ?? '');
      setValue('tipoPedidoId', params.tipoPedidoId ?? '');
      setValue('empenhoCodigoId', params.empenhoCodigoId ?? '');
    }
  }, [open, params?.itemId]);

  // helpers
  const strOrUndef = (v: any) =>
    v === undefined || v === null || `${v}`.trim() === '' ? undefined : String(v).trim();

  async function fetchPage(p: number) {
    if (!params) return;
    setLoading(true);
    try {
      // lê filtros atuais do form
      const formVals = getValues();
      const payload = {
        ...params,
        // aplica filtros SOMENTE se preenchidos
        tipoEnderecoId: strOrUndef(formVals.tipoEnderecoId),
        tipoPedidoId: strOrUndef(formVals.tipoPedidoId),
        empenhoCodigoId: strOrUndef(formVals.empenhoCodigoId),
        pageNumber: Math.max(p - 1, 0),
        pageSize,
      };

      const resp = await NovoEmpenhosService.pedidosVinculados(payload);

      const raw =
        Array.isArray(resp?.data)
          ? resp.data
          : typeof resp?.data === 'string'
          ? JSON.parse(resp.data)
          : [];

      const rows: PedidoVinculado[] = raw.map((r: any) => ({
        pedidoId: String(r.pedidoId ?? ''),
        estabelecimentoId: String(r.estabelecimentoId ?? ''),
        clienteRazaoSocial: String(r.clienteRazaoSocial ?? ''),
        pedidoItemQuantidade: Number(r.pedidoItemQuantidade ?? 0),
        usuarioNome: String(r.usuarioNome ?? ''),
        pedidoData: String(r.pedidoData ?? ''),
        transportadoraNome: String(r.transportadoraNome ?? ''),
        pedidoDataEntregaPrevista: String(r.pedidoDataEntregaPrevista ?? ''),
        pedidoSituacao: String(r.pedidoSituacao ?? ''),
        tipoEnderecoId: String(r.tipoEnderecoId ?? ''),
        clienteIdFaturamento: Number(r.clienteIdFaturamento ?? 0),
        clienteEnderecoSeq: Number(r.clienteEnderecoSeq ?? 0),
        endereco: String(r.endereco ?? ''),
        usuarioId: String(r.usuarioId ?? ''),
      }));

      const newData = p > page ? [...data, ...rows] : rows;
      const hasNext = rows.length === pageSize;
      const newCount = hasNext ? pageSize * p + 1 : (p - 1) * pageSize + rows.length;

      setData(newData);
      setCount(newCount);
      setPage(p);
    } catch (e) {
      console.error('Erro ao carregar pedidos vinculados', e);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    setData([]);
    setCount(0);
    setPage(1);
    fetchPage(1);
  }

  function handleClear() {
    // mantém os campos de exibição; limpa filtros
    reset({
      contrato: params?.contratoLicitacaoId ?? '',
      item: params?.itemId ?? '',
      fat: params?.clienteIdFaturamento ?? '',
      tipoEnderecoId: '',
      tipoPedidoId: '',
      empenhoCodigoId: '',
    });
    setData([]);
    setCount(0);
    setPage(1);
    fetchPage(1);
  }

  function getColumns(): AgColDef<PedidoVinculado>[] {
    return [
      { field: 'pedidoId', headerName: 'Pedido', minWidth: 120 },
      { field: 'pedidoSituacao', headerName: 'Situação', minWidth: 120 },
      {
        field: 'pedidoData',
        headerName: 'Data',
        minWidth: 160,
        cellRenderer: ({ value }) =>
          value ? new Date(value).toLocaleString('pt-BR') : '',
      },
      {
        field: 'pedidoDataEntregaPrevista',
        headerName: 'Entrega Prevista',
        minWidth: 160,
        cellRenderer: ({ value }) =>
          value ? new Date(value).toLocaleDateString('pt-BR') : '',
      },
      { field: 'pedidoItemQuantidade', headerName: 'Qtde', minWidth: 100 },
      { field: 'endereco', headerName: 'Endereço', minWidth: 260 },
      { field: 'transportadoraNome', headerName: 'Transportadora', minWidth: 180 },
      { field: 'clienteRazaoSocial', headerName: 'Cliente', minWidth: 220 },
      { field: 'estabelecimentoId', headerName: 'CD', minWidth: 80 },
      { field: 'tipoEnderecoId', headerName: 'Tipo End.', minWidth: 110 },
      { field: 'clienteIdFaturamento', headerName: 'ID Faturamento', minWidth: 130 },
      { field: 'clienteEnderecoSeq', headerName: 'Endereço Seq', minWidth: 120 },
      { field: 'usuarioNome', headerName: 'Usuário', minWidth: 140 },
    ];
  }

  function renderHeader() {
    return (
      <CardFilter
        title={titulo ?? 'Pedidos vinculados'}
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        singleFilter={
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            {/* Linha 1 - somente leitura (contexto) */}
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl control={control} label="Contrato" name="contrato" disabled />
            </Grid>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl control={control} label="Item" name="item" disabled />
            </Grid>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl control={control} label="CNPJ Faturamento" name="fat" disabled />
            </Grid>

            {/* Linha 2 - filtros da API */}
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl
                control={control}
                label="Tipo Endereço (tipoEnderecoId)"
                name="tipoEnderecoId"
                size="small"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl
                control={control}
                label="Tipo Pedido (tipoPedidoId)"
                name="tipoPedidoId"
                size="small"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
              <InputControl
                control={control}
                label="Empenho/Documento (empenhoCodigoId)"
                name="empenhoCodigoId"
                size="small"
              />
            </Grid>
          </Grid>
        }
      />
    );
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Pedidos vinculados"
      open={open}
      onClose={onClose}
      actions={[
        <Button key="fechar" variant="outlined" color="primary" onClick={onClose}>
          Fechar
        </Button>,
      ]}
    >
      <Stack style={{ flexGrow: 1, height: '100%' }} gap="16px">
        {renderHeader()}
        <Stack style={{ flexGrow: 1 }}>
          <AutoSizer>
            {({ width, height }) => (
              <AgTable<PedidoVinculado>
                columnDefs={getColumns()}
                rowData={data}
                totalCount={count}
                paginationType="infinite"
                onGetData={fetchPage}
                pageSize={pageSize}
                page={page}
                autoFireFirstTime={true}
                height={height}
                minHeight={height}
                width={width}
                loading={loading}
                gridOptions={{
                  getRowId: (p) => p.data.pedidoId,
                  rowSelection: 'single',
                }}
              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>
    </Modal>
  );
}

export default PedidosVinculadosModal;
