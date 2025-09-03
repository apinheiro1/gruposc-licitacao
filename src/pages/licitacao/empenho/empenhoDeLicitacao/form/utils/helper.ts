import { SelectOptionType } from 'gruposc-ui';

/** já existente (mantenha) */
export function toISO(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? undefined : d.toISOString();
}

/** Tipo das opções do select de faturamento */
export type FaturamentoOption = SelectOptionType & {
  cnpj: string;
  razaoSocial: string;
};

/** Normaliza o valor que vem do SelectControl (number | string | {value,label}) */
export function normalizeSelectValue(
  raw: unknown
): { id?: number; label?: string } {
  if (raw == null || raw === '') return { id: undefined, label: undefined };

  if (typeof raw === 'object') {
    const v = Number((raw as any).value);
    const lbl = String((raw as any).label ?? '');
    return { id: Number.isFinite(v) ? v : undefined, label: lbl || undefined };
  }

  if (typeof raw === 'number') return { id: raw, label: undefined };

  // string pode ser "13890" ou o próprio label "CNPJ: ... | RAZÃO ..."
  const asNumber = Number(raw);
  if (Number.isFinite(asNumber)) return { id: asNumber, label: undefined };

  return { id: undefined, label: String(raw) };
}

/**
 * Retorna a opção selecionada no combo de faturamento,
 * comparando por id (value) ou por label.
 */
export function resolveFaturamentoOption(
  options: FaturamentoOption[] | undefined,
  rawValue: unknown
): FaturamentoOption | undefined {
  if (!options?.length) return undefined;

  const { id, label } = normalizeSelectValue(rawValue);

  if (id != null) {
    const byId = options.find((o) => Number(o.value) === Number(id));
    if (byId) return byId;
  }

  if (label) {
    const byLabel = options.find((o) => String(o.label) === label);
    if (byLabel) return byLabel;
  }

  return undefined;
}
