import { Rx, useRxSet, useRxValue } from "@effect-rx/rx-react";
import type { ReactNode } from "react";

const counter = Rx.make(0);

export function Counter() {
  const count = useRxValue(counter);
  return <>useRxValue is {count}</>;
}

export function CounterButton({ children }: { children: ReactNode }) {
  const setCount = useRxSet(counter);

  return (
    <button onClick={() => setCount((count) => count + 1)}>{children}</button>
  );
}
