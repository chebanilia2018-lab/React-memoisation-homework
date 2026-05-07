import { useState, useMemo, useCallback, useRef } from "react";
import Header from "./components/Header";
import HeavyComponent from "./components/HeavyComponent";

function slowCalculation(num) {
  console.log("Heavy calculation running...");

  let i = 0;
  while (i < 50000000) {
    i++;
  }

  return num * 2;
}

export default function App() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

 
  const memoizedValue = useMemo(() => {
    return slowCalculation(count);
  }, [count]);

 
  const [showSlowVersion, setShowSlowVersion] = useState(false);

  const result = showSlowVersion
    ? slowCalculation(count)
    : memoizedValue;

  
  const handleHeaderClick = useCallback(() => {
    console.log("Header button clicked");
  }, []);

  
  const renderCount = useRef(0);
  renderCount.current++;

  const style = {
    background: dark ? "#111" : "#f5f5f5",
    color: dark ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={style}>
      <h3>App renders: {renderCount.current}</h3>

      <Header onHeaderClick={handleHeaderClick} />

      <h2>Result: {result}</h2>

      <button onClick={() => setCount((c) => c + 1)}>
        Increase ({count})
      </button>

      <br /><br />

      <button onClick={() => setDark((d) => !d)}>
        Toggle Theme
      </button>

      <br /><br />

      <button onClick={() => setShowSlowVersion((s) => !s)}>
        useMemo: {showSlowVersion ? "OFF (slow)" : "ON (memo)"}
      </button>

      <HeavyComponent />
    </div>
  );
}