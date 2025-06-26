import { AgColDef, AgTable, Button, Modal } from "gruposc-ui";
import { EmpenhoHistoricoItem } from "../../types/EmpenhoHistoricoItemTypes"
import AutoSizer from 'react-virtualized-auto-sizer'
import { Chip, IconButton, Stack, Tooltip } from '@mui/material'
import { useEffect, useState } from 'react'
import LogAprovarEmpenhoService from '../../services/LogAprovarEmpenhoService'
import dayjs from 'dayjs'
import { FaCircle } from 'react-icons/fa'
import { AprovarEmpenhoStatus } from '../../constants/AprovarEmpenhoConstants'
import { BsFillCloudDownloadFill } from 'react-icons/bs'

interface MotivoAprovarEmpenhoProps {
  item: EmpenhoHistoricoItem | null;
  onClose: () => void;
}

export function MotivoAprovarEmpenho({ item, onClose }: MotivoAprovarEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [dataUser, setDataUser] = useState<any[]>([]);
  const [dataFiles, setDataFiles] = useState<any[]>([]);

  useEffect(() => {
    if (item) {
      setDataUser([]);
      setDataFiles([]);
      setCurrentPage(1);
    }
  }, [item]);

  function handleClose() {
    onClose?.();
  }

  async function handleGetData(page: number) {

    try {
      const response = await LogAprovarEmpenhoService.listDataFiles({
        contratoLicitacaoId: item.contratoLicitacaoId,
        clienteId: item.clienteId,
        estabelecimentoId: item.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        tipoPedidoId: item.tipoPedidoId,
        empenhoCodigoId: item.empenhoCodigoId,
        clienteIdFaturamento: item.clienteIdFaturamento,
      });

      const { data } = response;

      setCurrentPage(page);
      setDataFiles(data);
    } catch (e) {
      console.log("erro handleGetDataFiles", e);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      { field: "usuarioId", headerName: "Nome"},
    ];

    return columns;
  }

  return (
    <Modal
    maxWidth="xl"
    fullWidth
    title="Log de Aprovação e Reprovação"
    open={item != null}
    onClose={handleClose}
  >
    MotivoAprovarEmpenhoProps
  </Modal>

  );
}
