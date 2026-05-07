import { memo, useRef } from "react";

function Header({ onHeaderClick }) {
  console.log("Header rendered");

  const renderCount = useRef(0);
  renderCount.current++;

  return (
    <div>
      <h1>Memoization Demo</h1>

      <p>Header renders: {renderCount.current}</p>

      <button onClick={onHeaderClick}>
        Click inside header
      </button>
    </div>
  );
}

export default memo(Header);