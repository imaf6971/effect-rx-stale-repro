import { Rx, useRx } from "@effect-rx/rx-react";

const counter = Rx.make(0);

export function FullCounter() {
  const [count, setCount] = useRx(counter);

  return (
    <button onClick={() => setCount((count) => count + 1)}>
      useRx(counter)[0] is {count}
    </button>
  );
}
