import React, { useState } from "react";

export default function RandomQuoteGenerator() {
  const quotes = [
    "Keep learning every day.",
    "Small progress is still progress.",
    "Practice makes improvement.",
    "Stay curious and keep building.",
    "Every bug teaches something new."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Random Quote Generator</h2>
      <p>{quote}</p>
      <button onClick={generateQuote}>Generate Quote</button>
    </div>
  );
}