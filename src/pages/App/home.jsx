import React, { useContext, useState } from "react";
import UseEffect from "../../components/useEffect";
import { useAuth } from "../../context/authProvider";
import { Link } from "react-router-dom";

export default function Home() {
  const { user, login } = useAuth();
  const [name, setName] = useState("");

  return (
    <div>
      <h1>user Name :{user}</h1>
      <h1>state Name :{name}</h1>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(text) => setName(text.target.value)}
      />
      <button onClick={() => login(name)}>update name</button>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"} state={{ from: "about-us" }}>
        go to contact us
      </Link>{" "}
      <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
      {/* <UseEffect /> */}
    </div>
  );
}
