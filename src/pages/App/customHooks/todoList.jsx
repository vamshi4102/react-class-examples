import React from "react";
import useFetchData from "../../../hooks/useFetchData";

function TODOList() {
  const url = "https://jsonplaceholder.typicode.com/todos";
  const { data, error, loading } = useFetchData(url);

  if (error) {
    return <div>error...</div>;
  }
  if (loading) {
    return <div>loading...</div>;
  }
  return (
    <div>
      <h1>TO-DO list</h1>
      {data?.map((todo) => (
        <div>todo: {todo.title}</div>
      ))}
    </div>
  );
}

export default TODOList;
