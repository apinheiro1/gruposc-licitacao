import { useEffect, useState, useMemo } from "react";
import { Stack, Box } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  Modal,
  Input,
  Select,
  InputMoney,
  useDialogConfirm,
  DialogConfirm,
  SelectOptionType,
  useCellInputWithDebounce,
  useCellSelectOnChange
} from "gruposc-ui";
import { toast } from 'react-toastify';
import { IconButton } from "@mui/material";
import { useQuery } from '@tanstack/react-query';
import { MdDelete } from "react-icons/md";
import AutoSizer from "react-virtualized-auto-sizer";
import ProdutoService from '../services/ProdutoService';
import FabricanteService from '../services/FabricanteService';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { ConcorrenteApiList } from "../types/ConcorrentesTypes";
import ConcorrentesService from "../services/ConcorrenteService";



interface PropostaNewItemFormProps {
  open: boolean;
  item: any;
  onClose: () => void;
}

function novoConcorrente(posicao: number, colocacao: number, item: any): ConcorrenteApiList {
  return {
    propostaId: 0,
    sequencEdital: item.sequencia,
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
  const [concorrentes, setconcorrente] = useState<ConcorrenteApiList[]>([]);

  const handleClose = () => onClose?.();

  async function carregarConcorrentes() {
    try {
      const response = await ConcorrentesService.list(item.propostaId.toString());
      const concorrentesFiltrados = response
        .filter(c => c.sequencEdital === item.sequencia)
        .map((c, index) => ({
          ...c,
          posicao: index + 1,
          colocacao: index + 1,
        }));

      setconcorrente(concorrentesFiltrados);
    } catch (error) {
      console.error("Erro ao carregar concorrentes", error);
      setconcorrente([]);
    }
  }

  const renumerar = (data: ConcorrenteApiList[]) => {
    return data.map((item, idx) => ({
      ...item,
      posicao: idx + 1,
    }));
  };

  const handleAdicionarConcorrente = () => {
    setconcorrente((prev) => {
      const novaPosicao = prev.length + 1;
      return [...prev, novoConcorrente(novaPosicao, novaPosicao, item)];
    });
  };

  const handleCellEdit = (params: any) => {
    const { rowIndex, colDef, newValue } = params;

    setconcorrente((prev) => {
      let newData = prev.map((item, idx) =>
        idx === rowIndex ? { ...item, [colDef.field]: colDef.field === "posicao" || colDef.field === "colocacao" ? Number(newValue) : newValue } : item
      );

      if (colDef.field === "posicao") {
        newData = newData.sort((a, b) => a.posicao - b.posicao);
      }

      return newData;
    });
  };

  const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ['fabricantes'],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteNome,
        }))
      ),
  });

  const { data: produtos } = useQuery<SelectOptionType[]>({
    queryKey: ['produtos'],
    queryFn: () =>
      ProdutoService.list().then((data) =>
        data.map((item) => ({
          label: `${item.itemDescricao} (${item.itemId})`,
          value: item.itemDescricao
        }))
      ),
  });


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
        onConfirm={handleOnConfirmDelete}
        maxWidth="xs"
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);

  function handleRemoveItem(index: number) {
    dialog.handleOpen({
      index,
    });
  }

  function handleOnConfirmDelete() {
    const itemToDelete = concorrentes[dialog.data.index];
    setconcorrente(concorrentes.filter((_, idx) => idx !== dialog.data.index));
    if (itemToDelete.propostaId > 0)
      ConcorrentesService.delete(itemToDelete.propostaId, itemToDelete.sequencEdital);

    dialog.handleClose();
  }

  const handleRowDragEnd = (event: any) => {
    const rows = event.api.getRenderedNodes().map((node: any) => node.data);
    setconcorrente(renumerar(rows));
  };
  const handleSalvarConcorrentes = async () => {
    try {
      const payload = concorrentes.map((c) => ({
        propostaId: item.propostaId,
        sequencEdital: c.sequencEdital,
        posicao: c.posicao,
        colocacao: c.colocacao,
        nomeConcorrente: c.nomeConcorrente,
        marcaProduto: c.marcaProduto,
        notas: c.notas,
        valorInicial: Number(c.valorInicial),
        valorFinal: Number(c.valorFinal),
      }));

      await ConcorrentesService.save(payload, payload[0].propostaId, payload[0].sequencEdital);

      toast.success("Concorrentes salvos com sucesso!");
    } catch (error: any) {
      console.error("Erro ao salvar concorrentes", error);
      if (error?.response?.data?.message) {
        toast.error(`Erro: ${error.response.data.message}`);
      } else {
        toast.error("Erro ao salvar concorrentes");
      }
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
        const index = concorrentes.findIndex(item => item.posicao === data.posicao);

        const moveUp = () => {
          if (index <= 0) return;
          setconcorrente((prev) => {
            const newData = [...prev];
            [newData[index - 1], newData[index]] = [newData[index], newData[index - 1]];
            return renumerar(newData);
          });
        };

        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {index !== 0 && (
              <IconButton size="small" onClick={moveUp}>
                <ArrowUpwardIcon fontSize="small" />
              </IconButton>
            )}
          </div>
        );
      },
    },
    {
      field: "colocacao",
      headerName: "Colocação",
      editable: true,
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setconcorrente
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },
    {
      field: "nomeConcorrente",
      headerName: "Concorrente",
      cellRenderer: ({ data: row, node: { rowIndex } }) => {
        const inputProps = useCellSelectOnChange<ConcorrenteApiList>(
          row!,
          "nomeConcorrente",
          rowIndex,
          setconcorrente
        );

        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
          >
            <Select options={fabricantes} {...inputProps} fullWidth />
          </Box>
        );
      },
    },
    {
      field: "valorInicial",
      headerName: "Valor Inicial",
      cellRenderer: (params) => {
        const { node: { rowIndex }, data } = params;

        const handleChange = (newValue: number) => {
          setconcorrente((prev) =>
            prev.map((item, idx) =>
              idx === rowIndex
                ? { ...item, valorInicial: newValue || 0 }
                : item
            )
          );
        };

        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <InputMoney
              value={data?.valorInicial ?? 0}
              onChange={handleChange as any}
            />
          </Box>
        );
      },
    },
    {
      field: "valorFinal",
      headerName: "Valor Final",
      cellRenderer: (params) => {
        const { node: { rowIndex }, data } = params;

        const handleChange = (newValue: number) => {
          setconcorrente((prev) =>
            prev.map((item, idx) =>
              idx === rowIndex
                ? { ...item, valorFinal: newValue || 0 }
                : item
            )
          );
        };

        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <InputMoney
              value={data?.valorFinal ?? 0}
              onChange={handleChange as any}
            />
          </Box>
        );
      },
    },
    {
      field: "marcaProduto", headerName: "Marca/Fabricante",
      cellRenderer: ({ data: row, node: { rowIndex } }) => {
        const inputProps = useCellSelectOnChange<ConcorrenteApiList>(
          row!,
          "marcaProduto",
          rowIndex,
          setconcorrente
        );

        return (
          <Box
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
          >
            <Select options={produtos} {...inputProps} fullWidth />
          </Box>
        );
      },
    },

    {
      field: "notas",
      headerName: "Observação",
      cellRenderer: (params) => {
        const inputProps = useCellInputWithDebounce<ConcorrenteApiList>(
          "string",
          params,
          setconcorrente
        );
        return (
          <Box height="100%" display="flex" justifyContent="center" alignItems="center">
            <Input {...inputProps} />
          </Box>
        );
      },
    },

    {
      field: "propostaId",
      headerName: "Excluir",
      minWidth: 100,
      cellRenderer: ({
        data: row,
        node: { rowIndex },
      }): React.JSX.Element => (
        <Stack direction="row" gap="4px">
          <IconButton onClick={() => handleRemoveItem(rowIndex)}>
            <MdDelete />
          </IconButton>
        </Stack>
      ),
    },

  ];

  return (
    <>
      <Modal
        maxWidth="lg"
        fullWidth
        fullHeight
        title="Concorrentes"
        open={open}
        onClose={handleClose}
        actions={[
          <Button key="fechar" variant="outlined" onClick={handleClose}>Fechar</Button>,
          <Button key="salvar" variant="contained" color="success" onClick={handleSalvarConcorrentes}>Salvar</Button>,
        ]}
      >
        <Stack style={{ flexGrow: 1, height: "100%", gap: 8, padding: '8px 0' }}>
          <Box display="flex" justifyContent="flex-end">
            <Button variant="contained" onClick={handleAdicionarConcorrente}>
              Adicionar Concorrente
            </Button>
          </Box>

          <AutoSizer>
            {({ height, width }) => (
              <AgTable<ConcorrenteApiList>
                columnDefs={columns}
                rowData={concorrentes}
                paginationType="infinite"
                height={height - 50}
                minHeight={height - 50}
                width={width}
                onCellValueChanged={handleCellEdit}
                rowDragManaged
                animateRows
                onRowDragEnd={handleRowDragEnd}
                noRowsOverlayComponent={() => (
                  <Box
                    height="100%"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    fontWeight="bold"
                    fontSize={16}
                  >
                    Nenhum concorrente adicionado
                  </Box>
                )}
              />
            )}
          </AutoSizer>
        </Stack>
      </Modal>
      {renderedDialogConfirmDelete}
    </>
  );
}
