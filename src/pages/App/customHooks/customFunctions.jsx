import React,{ useState } from "react";
import { formatRupee, formatUsername } from "../../../functions";

function CustomFunctions() {
    const [name, setName] = useState("VsmTsdJHdd")

    const updateName = () => {
       const nameIs = formatUsername(name)
       setName(nameIs)
    }


  return (
    <div>
      <h1>custom functions</h1>
      <p>name is: {name}</p>
      <p>amount is: {formatRupee(800000)}</p>
      <button onClick={() => updateName()}>update the name</button>
    </div>
  );
}

export default CustomFunctions;
