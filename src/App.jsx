import { useState } from "react";
import "./App.css";

const App = () => {
  const [answer, setAnswer] = useState("");

  const buttons = [
    "1",
    "2",
    "3",
    "+",
    "4",
    "5",
    "6",
    "-",
    "7",
    "8",
    "9",
    "*",
    "c",
    "0",
    "=",
    "/",
  ];

  const handleClick = (btn) => {
    if (btn === "c") {
      setAnswer("");
    } else if (btn === "=") {
      setAnswer(String(eval(answer)));
    } else {
      setAnswer(answer + btn);
    }
  };

  return (
    <div className="calculator">
      <div className="display">Answer is: {answer || "0"}</div>
      <div className="keypad">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
