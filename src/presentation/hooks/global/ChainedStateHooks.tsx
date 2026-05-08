import { useEffect, useState } from "react";

export const useChainedState = <T,>(
  chainedFunctions: Array<(value: T) => void>,
  initialState: T
) => {
  const [value, setValue] = useState<T>(initialState);

  useEffect(() => {
    for (const fn of chainedFunctions) {
      fn(value);
    }
  }, [value]);

  return [value, setValue] as const;
};