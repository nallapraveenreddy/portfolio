import React, { useState } from "react";

const Calculator = () => {
  const [operand1, SetOperand1] = useState(0);
  const [operand2, SetOperand2] = useState(0);
  const [expression, setExpression] = useState("");
  const [error, setError] = useState("");
  const [result, SetResult] = useState(0);
  const numbers = [
    "9",
    "8",
    "7",
    "6",
    "5",
    "4",
    "3",
    "2",
    "1",
    "0",
    "+",
    "-",
    "*",
    "/",
  ];

  const handleChange = (value) => {
    setExpression(expression + value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (expression.includes("/0")) {
        throw new Error("Cannot divide by zero");
      }
      setExpression(eval(expression));
    } catch (error) {
      setError(error.message || "Error");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <input type="text" value={expression} defaultValue={"0"} />

        <button
          style={{ marginLeft: "10px" }}
          value="C"
          onClick={() => {
            setExpression("");
            setError("");
          }}
        >
          X
        </button>
      </div>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div>
        {numbers.map((num, index) => (
          <>
            <button
              key={num}
              value={num}
              onClick={() => handleChange(num)}
              style={{
                margin: "5px",
                height: "40px",
                width: "40px",
                backgroundColor: "#f0f0f0",
                color: "#000",
              }}
            >
              {num}
            </button>
            {(index + 1) % 3 === 0 && <br />}
          </>
        ))}

        <button
          value="="
          style={{ margin: "5px", height: "40px", width: "40px" }}
          onClick={handleSubmit}
        >
          =
        </button>
      </div>
    </div>
  );
};

export default Calculator;
