import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UseEffect() {
  const [todos, setTodos] = useState([]);

  function fetchData() {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((response) => response.json())
      .then((json) => setTodos(json));
  }
  useEffect(() => {
      const getData =  fetchData();
     return () => clearInterval(getData);
    // effect code here
  }, []);
useEffect(() => {
  const id = setInterval(() => console.log('Tick'), 1000);
  return () => clearInterval(id);
}, []);

  return (
    <div>
      {todos.map((item) => (
        <Link to={"profile/" + item?.id}>
          <div
            style={{
              padding: 15,
              borderWidth: 1,
              borderColor: "red",
              margin: 10,
              backgroundColor: item?.completed ? "green" : "#f3f3f3",
            }}
          >
            Todo:{item?.title}
          </div>
        </Link>
      ))}
      <h1>use Effect</h1>
    </div>
  );
}
