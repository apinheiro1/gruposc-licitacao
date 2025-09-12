import { zodResolver } from "@hookform/resolvers/zod";
import { IconButton, Tooltip } from "@mui/material";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  Modal,
  SelectAllHeader,
  SelectCheckboxRenderer,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { FaCheck } from "react-icons/fa";
import {
  ContratoEnderecoFormData,
  ContratoEnderecoSchema,
} from "../ContratoForm.Schema";
import { useState } from "react";
import { ClienteEnderecoApi } from "../../types/ClienteTypes";

const ROW_HEIGHT = 42;
const HEADER_HEIGHT = 70;
const MAX_GRID_HEIGHT = 250;

function calcTotalGridHeight(
  qtdItens: number,
  maxHeight: number = MAX_GRID_HEIGHT
) {
  return Math.min(maxHeight, HEADER_HEIGHT + qtdItens * ROW_HEIGHT);
}

interface ContratoEnderecoPesquisaProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: any) => void;
  enderecos: Partial<ClienteEnderecoApi>[];
}

export function ContratoEnderecoPesquisa({
  open,
  onClose,
  enderecos,
  onSelectItem,
}: ContratoEnderecoPesquisaProps) {
  const { control, watch, handleSubmit, setValue, reset } =
    useForm<ContratoEnderecoFormData>({
      resolver: zodResolver(ContratoEnderecoSchema),
    });

  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selecteds, setSelecteds] = useState<number[]>([]);

  function handleClose() {
    onClose?.();
  }

  function handleSelectAllChange(value: boolean) {
    setSelectAll(value);
    const currentPageIds = enderecos.map((item) => Number(item.clienteEnderecoSeq));
    if (value) {
      setSelecteds((prev) => [...prev, ...currentPageIds]);
    } else {
      setSelecteds((prev) => prev.filter((id) => !currentPageIds.includes(id)));
    }
  }

  function handleSelectionChange(selectedItems: number[]) {
    setSelecteds(selectedItems);
    const allCurrentSelected = enderecos.every((item) =>
      selectedItems.includes(Number(item.clienteEnderecoSeq))
    );
    setSelectAll(allCurrentSelected);
  }

  function handleSelectRow(item: Partial<ClienteEnderecoApi>) {
    onSelectItem([item]);
    handleClose();
  }

  function handleAdicionar() {
    const selectedRows = enderecos.filter((e) =>
      selecteds.includes(Number(e.clienteEnderecoSeq))
    );
    onSelectItem(selectedRows);
    handleClose();
  }


  const columns: AgColDef<Partial<ClienteEnderecoApi>>[] = [
    {
      width: 60,
      maxWidth: 60,
      cellRenderer: SelectCheckboxRenderer,
      headerComponent: SelectAllHeader,
    },
    { field: "tipoEnderecoDescricao", headerName: "Tipo de endereço" },
    { field: "clienteEnderecoCEP", headerName: "CEP" },
    { field: "clienteEndereco", headerName: "Endereço" },
    { field: "clienteEnderecoBairro", headerName: "Bairro" },
    { field: "clienteEnderecoCidade", headerName: "Cidade" },
    { field: "ufId", headerName: "UF" },
    { field: "paisNome", headerName: "País" },
    { field: "representanteNome", headerName: "Representante" },
    {
      field: "clienteEnderecoSeq",
      headerName: "Selecionar",
      maxWidth: 80,
      minWidth: 80,
      cellRenderer: (params: any) => (
        <Stack direction="row">
          <Tooltip title="Selecionar Item">
            <IconButton color="success"
              onClick={() => handleSelectRow(params.data)}>
              <FaCheck size={24} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  const height = calcTotalGridHeight(enderecos.length);

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Contrato X Endereços"
      open={open}
      onClose={handleClose}
      actions={[
        <Button
          variant="outlined"
          color="primary"
          onClick={handleAdicionar}
        >
          Adicionar
        </Button>,
        <Button variant="outlined" onClick={handleClose}>
          Fechar
        </Button>,
      ]}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Stack flex={1} minHeight={height}>
          <AgTable<Partial<ClienteEnderecoApi>>
            columnDefs={columns}
            rowData={enderecos}
            totalCount={enderecos.length}
            paginationType="infinite"
            height={height}
            minHeight={height}
            selectedAll={selectAll}
            selectedItems={selecteds}
            onSelectedItemsChange={handleSelectionChange}
            onSelectAllChanged={handleSelectAllChange}
            getRowId={(item) => Number(item.clienteEnderecoSeq)}
          />
        </Stack>
      </Stack>
    </Modal>
  );
}
