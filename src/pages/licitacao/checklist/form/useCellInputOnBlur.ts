import { useState, ChangeEvent } from "react";
import { Dispatch, SetStateAction } from "react";

export function useCellInputOnBlur<T>(
  rowData: T,
  field: keyof T,
  identificatorField: keyof T,
  updateList: Dispatch<SetStateAction<T[]>>
) {
  // 1) estado local imediato
  const [localValue, setLocalValue] = useState(
    String(rowData[field] ?? "")
  );

  // 2) só atualiza o array QUANDO perder o foco
  const handleBlur = () => {
    updateList(oldList => {
      const idx = oldList.findIndex(
        item => item[identificatorField] === rowData[identificatorField]
      );
      if (idx < 0) return oldList;
      const copy = [...oldList];
      copy[idx] = {
        ...copy[idx],
        [field]: (localValue as unknown) as T[typeof field],
      };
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
