import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Counter, CounterButton } from "./CounterButton";
import { FullCounter } from "./FullCounter";

function App() {
  const [isActive, setIsActive] = useState(false);
  const [isActive0, setIsActive0] = useState(false);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <div>
          <button onClick={() => setIsActive((active) => !active)}>
            Toggle
          </button>
          {isActive && (
            <CounterButton>
              <Counter />
            </CounterButton>
          )}
        </div>
        <div>
          <button onClick={() => setIsActive0((active) => !active)}>
            Toggle
          </button>
          {isActive0 && <FullCounter />}
        </div>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
