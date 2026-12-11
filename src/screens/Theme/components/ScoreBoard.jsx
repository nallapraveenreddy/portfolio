import React from "react";

const ScoreBoard = ({ score }) => {
  return (
    <div>
      <span>Score: {score}</span>
      <br />
      {score >= 20 && <span>Target Reached</span>}
    </div>
  );
};

export default ScoreBoard;
