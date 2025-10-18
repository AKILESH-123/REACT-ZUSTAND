import React from "react";
import useUserStore from "../store/Userstore";
import "../styles/Nameinput.css";

function Nameinput() {
  const { username, setUsername } = useUserStore();

  return (
    <div className="input-container">
      <h2>Enter Your Name</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Type your name..."
        className="name-input"
      />
    </div>
  );
}

export default Nameinput;
