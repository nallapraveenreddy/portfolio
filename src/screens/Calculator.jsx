import { Fragment, useState } from "react";

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [error, setError] = useState("");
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
    setExpression((previous) => previous + value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (expression.includes("/0")) {
        throw new Error("Cannot divide by zero");
      }
      setExpression(String(eval(expression)));
      setError("");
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
        <input
          aria-label="Calculator display"
          type="text"
          value={expression}
          readOnly
          placeholder="0"
        />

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
          <Fragment key={num}>
            <button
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
          </Fragment>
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
