import React, { useState } from "react";

function LocalStorage() {
  const [Name, setName] = useState("");

  const insertName = () => {
    localStorage.setItem("userName", JSON.stringify("Hanuman"));
  };
  const getName = () => {
    return localStorage.getItem("userName");
  };

  const removeName = () => {
     localStorage.removeItem("userName");
  };

  return (
    <div>
      <h1>local storage name: {Name}</h1>
      <button onClick={insertName}>insert name</button>
      <button onClick={getName}>getName: {getName()}</button>
      <button onClick={removeName}>remove</button>
    </div>
  );
}

export default LocalStorage;
