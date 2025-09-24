import { Stack } from "@mui/system";
import dayjs from 'dayjs';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  PropostaTypesUtils,
} from '../types/PropostaTypes';
import PropostaService from '../services/PropostaService';
import {
  AgColDef,
  AgTable,
  Button,
  Modal,
} from "gruposc-ui";
import AutoSizer from "react-virtualized-auto-sizer";
import { PropostaHistoricoApiList } from "../types/PropostaTypes";

interface PropostaHistoricoProps {
  open: boolean;
  onClose: () => void;
  idProposta: number;
}

export function PropostaHistorico({ open, onClose, idProposta }: PropostaHistoricoProps) {

  const [currentPageHistorico, setCurrentPageHistorico] = useState(1);
  const [dataChecklistHistorico, setDataChecklistHistorico] = useState([]);
  const [countHistorico, setCountHistorico] = useState(0);
  const [loadinglistHistorico, setLoadinglistHistorico] = useState(true);
  const pageSize = 50;

  async function handleGetDataHistorico(page: number) {
    setLoadinglistHistorico(true);
    try {

      const newObject = {
        propostaId: idProposta.toString()
      };
      const response = await PropostaService.listHistorico(
        PropostaTypesUtils.toApiFilter(newObject, {
          pageNumber: page,
          pageSize,
        })
      );

      const { data: rows, hasNextPage } = response;

      let newData = [...rows];

      if (page > currentPageHistorico) {
        newData = [...dataChecklistHistorico, ...newData];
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

      setCurrentPageHistorico(page);
      setDataChecklistHistorico(newData);
      setCountHistorico(newCount);
      setLoadinglistHistorico(false);
    } catch (e) {
      if (e.status === 400) {
        const errorMessage = e.response.data?.error;
        if (errorMessage.includes("erro")) {
          toast.error("Erro ao obter o histórico da  propostas")
        };
      }
      console.log('erro handleGetData', e);
    }
  }

  function handleClose() {
    onClose?.();
  }
  useEffect(() => {
    if (open && idProposta) {
      handleGetDataHistorico(1);
    }
  }, [open, idProposta]);

  const columns: AgColDef<PropostaHistoricoApiList>[] = [
    {
      field: "dataHora", headerName: "Data / Hora",
      cellRenderer: ({ data: row }) => row?.dataHora ? dayjs(row.dataHora).format('DD/MM/YYYY HH:mm:ss') : ''
    },
    { field: "usuario", headerName: "Usuário" },
    { field: "statusProcesso", headerName: "Status" },
    { field: "registros", headerName: "Registros" },
  ];

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Histórico"
      open={open}
      onClose={handleClose}
      actions={[
        <Button
          variant="outlined"
          onClick={handleClose}
        >
          Fechar
        </Button>
      ]}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<PropostaHistoricoApiList>
              rowData={dataChecklistHistorico}
              totalCount={countHistorico}
              paginationType='infinite'
              onGetData={handleGetDataHistorico}
              pageSize={pageSize}
              loading={loadinglistHistorico}
              page={currentPageHistorico}
              autoFireFirstTime={false}
              height={height}
              width={width}
              minHeight={height}
              localeText={{ noRowsToShow: 'Nenhum registro encontrado' }}
              columnDefs={columns}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
