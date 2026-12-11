import React from "react";

const ScoreControls = ({ score, step = 5, setScore, setTheme }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "10px",
        gap: "10px",
      }}
    >
      <button onClick={() => setScore(score + step)}>Add Points</button>
      <br />
      <button onClick={() => setScore(0)}>Reset</button>
      <br />
      <button onClick={() => setTheme((prev) => !prev)}>Switch Theme</button>
    </div>
  );
};

export default ScoreControls;
