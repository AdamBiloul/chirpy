import { useState } from "react";

interface CounterProps {
  value: number;
  onInc: () => void;
}

function Counter({ value, onInc }: CounterProps) {
  return (
    <button type="button" onClick={onInc}>
      {value}
    </button>
  );
}

export function CounterApp() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter
        value={a}
        onInc={() => setA((prev) => prev + 1)}
      />

      <Counter
        value={b}
        onInc={() => setB((prev) => prev + 1)}
      />

      <p>Somme : {a + b}</p>
    </>
  );
}