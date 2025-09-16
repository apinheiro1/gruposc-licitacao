import { useEffect, useState } from "react";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  Modal,
  Input,
  useCellInputWithDebounce
} from "gruposc-ui";
import { Box } from '@mui/system';
import AutoSizer from "react-virtualized-auto-sizer";
import { ConcorrenteApiList } from "../types/ConcorrentesTypes";
import ConcorrentesService from "../services/ConcorrenteService";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { IconButton } from "@mui/material";

interface PropostaNewItemFormProps {
  open: boolean;
  item: number;
  onClose: () => void;
}

function novoConcorrente(posicao: number, colocacao: number): ConcorrenteApiList {
  return {
    propostaId: 0,
    sequencEdital: "0",
    posicao,
    colocacao,
    nomeConcorrente: "",
    valorInicial: 0,
    valorFinal: 0,
    marcaProduto: "",
    notas: "",
  };
}

export function PropostaNewItemFormConcorrente({ open, onClose, item }: PropostaNewItemFormProps) {
  const [historico, setHistorico] = useState<ConcorrenteApiList[]>([]);

  const handleClose = () => onClose?.();

  async function carregarConcorrentes() {
    try {
      const response = await ConcorrentesService.list(item.toString());
      setHistorico(
        response.map((c, index) => ({
          ...c,
          posicao: index + 1,
        }))
      );
    } catch (error) {
      console.error("Erro ao carregar concorrentes", error);
      setHistorico([]);
    }
  }

  const renumerar = (data: ConcorrenteApiList[]) => {
    return data.map((item, idx) => ({ ...item, posicao: idx + 1 }));
  };

  const handleAdicionarConcorrente = () => {
    setHistorico((prev) => {
      const ultimaColocacao = prev.length > 0 ? prev[prev.length - 1].colocacao : 0;
      return renumerar([...prev, novoConcorrente(prev.length + 1, ultimaColocacao + 1)]);
    });
  };

  const handleCellEdit = (params: any) => {
    const { rowIndex, colDef, newValue } = params;
    setHistorico((prev) => {
      let newData = prev.map((item, idx) =>
        idx === rowIndex ? { ...item, [colDef.field]: newValue } : item
      );
      if (colDef.field === "posicao") {
        newData = renumerar(newData.sort((a, b) => a.posicao - b.posicao));
      }
      return newData;
    });
  };

  const handleRowDragEnd = (event: any) => {
    const rows = event.api.getRenderedNodes().map((node: any) => node.data);
    setHistorico(renumerar(rows));
  };

  const handleSalvarConcorrentes = async () => {
    try {
      const payload = historico.map((c) => ({
        propostaId: c.propostaId || item,
        sequencEdital: c.sequencEdital ?? "string",
        posicao: c.posicao,
        colocacao: c.colocacao,
        nomeConcorrente: c.nomeConcorrente,
        marcaProduto: c.marcaProduto,
        notas: c.notas,
        valorInicial: Number(c.valorInicial),
        valorFinal: Number(c.valorFinal),
      }));

      console.log("Payload enviado:", payload);
      //await ConcorrentesService.save(payload); 
      handleClose();
    } catch (error) {
      console.error("Erro ao salvar concorrentes", error);
    }
  };

  useEffect(() => {
    if (open) carregarConcorrentes();
  }, [open]);

  const columns: AgColDef<ConcorrenteApiList>[] = [
    {
      field: "posicao",
      headerName: "Ordem",
      editable: true,
      rowDrag: true,
      minWidth: 70,
      maxWidth: 90,
      suppressSizeToFit: true,
      cellRenderer: (params: any) => {
        const { data } = params;
        const index = historico.findIndex(item => item.posicao === data.posicao);

        if (index === 0) return <span>{data.posicao}</span>;

        const moveUp = () => {
          setHistorico((prev) => {
            const newData = [...prev];
            const current = newData[index];
            const above = newData[index - 1];

            [current.posicao, above.posicao] = [above.posicao, current.posicao];
            [current.colocacao, above.colocacao] = [above.colocacao, current.colocacao];

            [newData[index - 1], newData[index]] = [current, above];

            return newData;
          });
        };

        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton size="small" onClick={moveUp}>
              <ArrowUpwardIcon fontSize="small" />
            </IconButton>
            <span>{data.posicao}</span>
          </div>
        );
      },
    },
    { field: "colocacao", headerName: "Colocação", editable: false },
    {
      field: "nomeConcorrente", headerName: "Concorrente",
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setHistorico
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },
    {
      field: "valorInicial", headerName: "Valor Inicial",
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setHistorico
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },
    {
      field: "valorFinal", headerName: "Valor Final",
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setHistorico
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },
    { field: "marcaProduto", headerName: "Marca/Fabricante" },
    {
      field: "notas", headerName: "Observação",
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setHistorico
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },
  ];

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Concorrentes"
      open={open}
      onClose={handleClose}
      actions={[
        <Button key="fechar" variant="outlined" onClick={handleClose}>Fechar</Button>,
        <Button key="adicionar" variant="contained" onClick={handleAdicionarConcorrente}>Adicionar Concorrente</Button>,
        <Button key="salvar" variant="contained" color="success" onClick={handleSalvarConcorrentes}>Salvar</Button>,
      ]}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<ConcorrenteApiList>
              columnDefs={columns}
              rowData={historico}
              paginationType="infinite"
              height={height}
              minHeight={height}
              width={width}
              onCellValueChanged={handleCellEdit}
              rowDragManaged
              animateRows
              onRowDragEnd={handleRowDragEnd}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
