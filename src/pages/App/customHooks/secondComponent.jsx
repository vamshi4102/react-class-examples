import React, { useState, useEffect } from "react";
import useCounter from "../../../hooks/useCounter";

function SecondComponent() {
  const { count, increment, decrease } = useCounter();

  return (
    <div>
      <h1>custom hooks</h1>
      {/* step one */}
      <h3>counter </h3>
      <button onClick={() => increment()}>increase {count}</button>
      <button onClick={() => decrease()}>decrease: {count}</button>
    </div>
  );
}

export default SecondComponent;
