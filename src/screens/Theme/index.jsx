import { useState, useEffect } from "react";
import ScoreBoard from "./components/ScoreBoard";
import ScoreControls from "./components/ScoreControls";

const Theme = () => {
  const [score, setScore] = useState(0);
  const [theme, setTheme] = useState(false);

  useEffect(() => {
    const previousBackground = document.body.style.backgroundColor;
    const previousColor = document.body.style.color;
    document.body.style.backgroundColor = theme ? "black" : "white";
    document.body.style.color = theme ? "white" : "black";
    return () => {
      document.body.style.backgroundColor = previousBackground;
      document.body.style.color = previousColor;
    };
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
