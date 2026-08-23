import { useState } from "react";
import Navbar from "./Navbar";
import Logic from "./Logic";

import "./App.css";

function App() {
  const todos = [
    {
      id: 1,
      title: "FINALIZE BAUHAUS EXHIBIT LAYOUT",
      category: "HIGH PRIORITY",
    },

    {
      id: 2,
      title: "REVIEW HELVETICA DOCUMENTATION",
      category: "MAINTENANCE",
    },
  ];

  return (
    <>
      <Navbar websitename="TASK.DIR" />
      <Logic />
      
    </>
  );
}

export default App;
