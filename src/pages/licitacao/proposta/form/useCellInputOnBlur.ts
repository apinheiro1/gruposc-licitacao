import { useState, ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";

export function useCellInputOnBlur<T>(
  rowData: T,
  field: keyof T,
  rowIndex: number,
  updateList: Dispatch<SetStateAction<T[]>>,
  processLineBeforeUpdating?: (rowData: T, index: number) => T
) {
  const [localValue, setLocalValue] = useState(
    String(rowData[field] ?? "")
  );

  const handleBlur = () => {
    updateList(oldList => {
      const copy = [...oldList];
      const newRow: T = {
        ...copy[rowIndex],
        [field]: (localValue as unknown) as T[typeof field],
      }

      copy[rowIndex] = processLineBeforeUpdating?.(newRow, rowIndex) ?? newRow;

      return copy;
    });
  };

  return {
    value: localValue,
    onChange: (e: ChangeEvent<HTMLInputElement>) =>
      setLocalValue(e.target.value),
    onBlur: handleBlur,
  };
}
