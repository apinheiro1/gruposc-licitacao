import { Box, Stack } from "@mui/system";
import {
  AutocompleteControl,
  Button,
  InputControl,
  InputMoneyControl,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import {
  ChecklistItemFormData,
  ChecklistItemSchema
} from "./PropostaForm.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid } from "@mui/material";
import { number } from "zod";
import React, { useEffect, useMemo, useRef, useState } from 'react';

interface PropostaNewItemFormProps {
  open: boolean
  item: ChecklistItemFormData | null;
  onSave: (itemId: number, valores: { precoUnitMinimo: number; valorInicial: number; valorFinal: number }) => void;
  onClose: () => void;
}


export function PropostaNewItemForm({
  open, item, onSave, onClose
}: PropostaNewItemFormProps) {
  const {
    control,
    handleSubmit,
    reset
  } = useForm<any>({
    defaultValues: {
      precoUnitMinimo: 0,
      valorInicial: 0,
      valorFinal: 0
    }
  });

  useEffect(() => {
    if (item) {
      reset({
        precoUnitMinimo: item.precoUnitMinimo ?? 0,
        valorInicial: item.valorInicial ?? 0,
        valorFinal: item.valorFinal ?? 0,
      });
    }
  }, [item, reset]);

  const handleConfirm = (data: ChecklistItemFormData) => {
    if (item) {
      onSave(item.sequencia, {
        precoUnitMinimo: data.precoUnitMinimo,
        valorInicial: data.valorInicial,
        valorFinal: data.valorFinal,
      });
    }
    onClose();
  };

  function renderCreateForm() {
    return (
      <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
          <InputMoneyControl
            control={control}
            label="Preço Unit. Mínimo"
            name="precoUnitMinimo"
            min={0}
            max={999999999999999999}
          />
        </Grid>
        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
          <InputMoneyControl
            control={control}
            label="Valor Inicial"
            name="valorInicial"
            min={0}
            max={999999999999999999}
          />
        </Grid>
        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
          <InputMoneyControl
            control={control}
            label="Valor Final"
            name="valorFinal"
            min={0}
            max={999999999999999999}
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title={"Dados dos Itens"}
      open={open}
      onClose={onClose}
      actions={
        <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ p: 2, pt: 0 }}>
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button
              key="salvar"
              variant="contained"
              onClick={handleSubmit(handleConfirm)} // ✅ importante
            >
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      {renderCreateForm()}
    </Modal>
  );
}
