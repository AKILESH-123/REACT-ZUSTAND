import React from "react";
import NameInput from "./components/Nameinput";
import NameDisplay from "./components/Namedisplay";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Zustand Username Manager</h1>
      <NameInput />
      <NameDisplay />
    </div>
  );
}

export default App;
