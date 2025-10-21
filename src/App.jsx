import React, { useState } from "react";
import Counter from "./components/StatefulComponent";
import PureDisplay from "./components/PureComponent";
import GreetingWithLogger from "./components/HigherOrderComponent";
import "./App.css";

export default function App() {
  const [value, setValue] = useState(0);

  return (
    <div className="app-container">
      <h1>🔹 React Component Types Demo</h1>

      <div className="component-block">
        <Counter />
      </div>

      <div className="component-block">
        <GreetingWithLogger name="Jawad" />
      </div>

      <div className="component-block">
        <PureDisplay value={value} />
        <div className="buttons">
          <button onClick={() => setValue(value)}>Re-render Same Value</button>
          <button onClick={() => setValue(value + 1)}>Change Value</button>
        </div>
      </div>
    </div>
  );
}
