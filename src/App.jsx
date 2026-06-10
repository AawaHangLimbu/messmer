import React, { useState } from "react";

export default function ColorGenerator() {
  const [color, setColor] = useState("#3498db");

  const generateColor = () => {
    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    setColor(randomColor);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
      }}
    >
      <h1>Random Color Generator</h1>
      <p>{color}</p>
      <button onClick={generateColor}>Generate Color</button>
    </div>
  );
}