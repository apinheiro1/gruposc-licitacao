import { useState, ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";

export function useCellCheckboxOnChange<T>(
  rowData: T,
  field: keyof T,
  rowIndex: number,
  valueToChecked: any,
  updateList: Dispatch<SetStateAction<T[]>>,
  processLineBeforeUpdating?: (rowData: T, index: number) => T
) {
  const [checked, setChecked] = useState(rowData[field] === valueToChecked)

  const handleChange = () => {
    setChecked(!checked);
    updateList(oldList => {
      const copy = [...oldList];
      const newRow: T = {
        ...copy[rowIndex],
        [field]: !checked,
      }

      copy[rowIndex] = processLineBeforeUpdating?.(newRow, rowIndex) ?? newRow;

      return copy;
    });
  };

  return {
    checked,
    onChange: handleChange,
  };
}
