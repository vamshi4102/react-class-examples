import React, { useState, useEffect } from "react";
import useFetchData from "../../../hooks/useFetchData";

function UsersList() {
const url = "https://jsonplaceholder.typicode.com/users";
const {data,error,loading} = useFetchData(url);

  if (error) {
    return <div>error...</div>;
  }
  if (loading) {
    return <div>loading...</div>;
  }
  return (
    <div>
      <h1>users list</h1>
      {data?.map((user) => (
        <div>name: {user.name}</div>
      ))}
    </div>
  );
}

export default UsersList;
