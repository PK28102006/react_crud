import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count has changed:", count);
  }, [count]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Increment / Decrement</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: "8px" }}>
        Increment
      </button>
      <button
        onClick={() => {
          if (count > 0) setCount(count - 1);
        }}
        disabled={count === 0}
        style={{ marginRight: "8px" }}
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
