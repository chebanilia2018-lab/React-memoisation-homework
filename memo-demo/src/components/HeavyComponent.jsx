import { memo, useRef } from "react";

function HeavyComponent() {
  console.log("Heavy component rendered");

  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div style={{ marginTop: "20px" }}>
      <p>Heavy component renders: {renderCount.current}</p>

      <p>
       Wrapped with React.memo to avoid re-rendering when nothing changes
      </p>
    </div>
  );
}

export default memo(HeavyComponent);