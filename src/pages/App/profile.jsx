import React, { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { users } from "../../assets/data";
export default function Profile() {
  const { userId } = useParams();
  const profile = users.find((user) => user.userId === userId);
  const isLogged = false;
  // if(!isLogged) {
  // return <Navigate to="/about" />;
  // }
  const [userTheId, setUserTheId] = useState(userId);
  const [todo, setTodo] = useState([]);

  function fetchData() {
    fetch("https://jsonplaceholder.typicode.com/todos/" + userTheId)
      .then((response) => response.json())
      .then((json) => console.log("json", json));
  }
  useEffect(() => {
    fetchData();
    // effect code here
  }, [userTheId]);
  return (
    <div>
      <h1>ToDo Id is: {userTheId}</h1>
      <button onClick={() => setUserTheId((prev) => Number(prev) + 1)}>
        increase todo id
      </button>
      <h1>ToDo Name is: {profile?.name ? profile?.name : "Unknown Person"}</h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    </div>
  );
}
