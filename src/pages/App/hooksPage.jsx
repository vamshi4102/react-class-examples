import React, { useState, useMemo, useCallback } from "react";
import HookList from "../../components/hookList";
function slowFunction(num) {
  console.log("Calling Slow Function...");
  for (let i = 0; i <= 1000000000; i++) {} // Heavy loop
  return num * 2;
}
function HooksPage() {
  const [Number, setNumber] = useState(0);
  const [IsDarkTheme, setIsDarkTheme] = useState(false);

  const themeStyle = {
    backgroundColor: IsDarkTheme ? "black" : "white",
    color: IsDarkTheme ? "white" : "black",
    padding: "20px",
  };

  // const getNumbers = () => {
  //   return [Number + 1, Number + 2, Number + 3];
  // };
  const getNumbers = useCallback(() => {
    return [Number + 1, Number + 2, Number + 3];
  }, [Number]);

  const doubleNumber = useMemo(() => {
    return slowFunction(Number);
  }, [Number]);
  return (
    <div>
      <h1>Number: {Number}</h1>
      <input type="number" onChange={(text) => setNumber(text.target.value)} />

      <div style={themeStyle}>
        <h2>Theme: {IsDarkTheme ? "Dark" : "Light"}</h2>
        {/* <h2>Updated Number: {doubleNumber}</h2> */}
        <button onClick={() => setIsDarkTheme(!IsDarkTheme)}>
          Toggle Theme
        </button>
      </div>
      {/* <HookList getList={getNumbers} /> */}
    </div>
  );
}

export default HooksPage;
