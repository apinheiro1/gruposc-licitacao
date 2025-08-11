import * as XLSX from "xlsx";
import { ZodSchema } from "zod";

export type VerifyDataFromImportOptions = {
  validateExtraColumns?: (extraColumns: string[], jsonData: any[]) => string | null;
  maxFileSize?: number;
};


export type VerifyDataFromImportResult<T> = {
  parsed: ReturnType<ZodSchema<T>["safeParse"]>;
  missingColumns: string[];
  extraColumns: string[];
  error?: string;
  mappedData?: any[];
};

/**
 * @param file - Arquivo a ser verificado
 * @param fieldMap - Mapeamento de colunas do arquivo para o schema
 * @param columnsToValidate - Colunas obrigatórias do arquivo
 * @param schema - Schema de validação dos dados
 * @param options - Opções de validação
 */
export async function verifyDataFromImport<T>(
  file: File,
  fieldMap: Record<string, string>,
  columnsToValidate: string[],
  schema: ZodSchema<T>,
  options?: VerifyDataFromImportOptions
): Promise<VerifyDataFromImportResult<T>> {
  if (options?.maxFileSize && file.size > options.maxFileSize) {
    return {
      parsed: { success: false } as any,
      missingColumns: [],
      extraColumns: [],
      error: "O arquivo não pode ter mais de " + (options.maxFileSize / 1_000_000) + "MB.",
    };
  }

  const data = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as ArrayBuffer);
    reader.onerror = () => reject("Erro ao ler o arquivo.");
    reader.readAsArrayBuffer(file);
  });

  const workbook = XLSX.read(data, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

  if (jsonData.length === 0) {
    return {
      parsed: { success: false } as any,
      missingColumns: [],
      extraColumns: [],
      error: "O arquivo está vazio.",
    };
  }

  const columnsFile = Object.keys(jsonData[0]);
  const missingColumns = columnsToValidate.filter((col) => !columnsFile.includes(col));
  if (missingColumns.length > 0) {
    return {
      parsed: { success: false } as any,
      missingColumns,
      extraColumns: [],
      error: `O arquivo está faltando as seguintes colunas obrigatórias: ${missingColumns.join(", ")}`,
    };
  }

  const extraColumns = columnsFile.filter((col) => !columnsToValidate.includes(col));
  if (options?.validateExtraColumns) {
    const extraError = options.validateExtraColumns(extraColumns, jsonData);
    if (extraError) {
      return {
        parsed: { success: false } as any,
        missingColumns: [],
        extraColumns,
        error: extraError,
      };
    }
  }

  const mappedData = jsonData.map((row, index) => {
    const mapped: any = {};
    for (const [excelCol, internalKey] of Object.entries(fieldMap)) {
      mapped[internalKey] = row[excelCol];
    }
    return mapped;
  });

  const parsed = schema.safeParse(mappedData);

  return {
    parsed,
    missingColumns,
    extraColumns,
    mappedData,
    error: parsed.success ? undefined : "O arquivo possui campos inválidos ou vazios.",
  };
}
