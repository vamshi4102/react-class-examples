import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AboutUs() {

  const navigate = useNavigate();
  const navigateToContact = () => {
    navigate("/contact")
  }
  return (
    <div>
      <h1>AboutUS</h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"} state={{ from: "about-us" }}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    <button onClick={navigateToContact}>let's go</button>
    </div>
  );
}
