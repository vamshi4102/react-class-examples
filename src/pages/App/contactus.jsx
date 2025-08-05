import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function ContactUs() {
  const location = useLocation();
  return (
    <div>
      <h1>ContactUs</h1>
      <h1>from? {location?.state?.from}</h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    </div>
  );
}
