import { useState } from "react";
import heroImg from "../assets/hero.png";

const Default = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className="counter-art">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <button
          type="button"
          className="counter"
          style={{ marginTop: "16px" }}
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  );
};

export default Default;
