import React, { useState, useEffect } from "react";
import ScoreBoard from "./components/ScoreBoard";
import ScoreControls from "./components/ScoreControls";

const Theme = () => {
  const [score, setScore] = useState(0);
  const [theme, setTheme] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = theme ? "black" : "white";
  }, [theme]);

  return (
    <div>
      <ScoreBoard score={score} />

      <ScoreControls
        score={score}
        setScore={setScore}
        setTheme={setTheme}
        step={5}
      />
    </div>
  );
};

export default Theme;
