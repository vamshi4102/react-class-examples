import React from "react";
import { Link, useParams,Navigate } from "react-router-dom";
import { users } from "../../assets/data";
export default function Profile() {
  const { userId } = useParams();
  const profile = users.find((user) => user.userId === userId);
  const isLogged = false;
  if(!isLogged) {
  return <Navigate to="/about" />;
  }
  return (
    <div>
      <h1>Profile Id is: {userId}</h1>
      <h1>
        Profile Name is: {profile?.name ? profile?.name : "Unknown Person"}
      </h1>
      <Link to={"/about"}>go to about us</Link> <br />
      <Link to={"/contact"}>go to contact us</Link> <br />
      <Link to={"/profile/3"}>go to profile us</Link> <br />
    </div>
  );
}
