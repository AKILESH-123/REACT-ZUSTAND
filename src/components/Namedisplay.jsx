import React from "react";
import useUserStore from "../store/Userstore";
import "../styles/Namedisplay.css";

function Namedisplay() {
  const username = useUserStore((state) => state.username);

  return (
    <div className="display-box">
      <h3>Welcome, {username ? username : "Guest"} </h3>
    </div>
  );
}

export default Namedisplay;
1