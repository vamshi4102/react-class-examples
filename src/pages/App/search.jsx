import React from "react";
import { useSearchParams,Link } from "react-router-dom";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("asdfg");
  return (
    <div>
      <h1>Search {query}</h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    </div>
  );
}
