import { SelectOptionType } from "gruposc-ui";
import { useState, ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";

export function useCellSelectOnChange<T>(
  rowData: T,
  field: keyof T,
  rowIndex: number,
  options: SelectOptionType[],
  updateList: Dispatch<SetStateAction<T[]>>,
  processLineBeforeUpdating?: (rowData: T, index: number) => T
) {
  const [localValue, setLocalValue] = useState(rowData[field] ?? null);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);

    updateList((oldList) => {
      const copy = [...oldList];
      const newRow: T = {
        ...copy[rowIndex],
        [field]: newValue,
      };

      copy[rowIndex] = processLineBeforeUpdating?.(newRow, rowIndex) ?? newRow;

      return copy;
    });
  };

  return {
    options,
    value: localValue,
    onChange: handleChange,
  };
}
