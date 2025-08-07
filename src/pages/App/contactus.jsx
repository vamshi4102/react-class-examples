import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authProvider";

export default function ContactUs() {
  const location = useLocation();
  const { user, login } = useAuth();
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(text) => setName(text.target.value)}
      />
      <button onClick={() => login(name)}>update name</button>
      <h1>current name is : {user}</h1>
      <hr />
      <h1>ContactUs</h1>
      <h1>from? {location?.state?.from}</h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    </div>
  );
}
