import Portfolio from "./screens/Portfolio/Portfolio.jsx";
import { useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Calculator from "./screens/Calculator.jsx";
import Counter from "./screens/Counter.jsx";
import API from "./screens/API/index.jsx";
import Theme from "./screens/Theme/index.jsx";
import OTP from "./screens/OTP/index.jsx";
import "./screens/practice.css";
import { ArrowLeft } from "lucide-react";
function PracticeLayout() {
  return (
    <main className="practice-page section-wrap">
      <Link className="text-link" to="/#projects">
        <ArrowLeft /> Back to portfolio
      </Link>
      <Outlet />
    </main>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route element={<PracticeLayout />}>
        <Route
          path="/calculator"
          element={
            <>
              <h1>Calculator</h1>
              <Calculator />
            </>
          }
        />
        <Route
          path="/counter"
          element={
            <>
              <h1>Counter</h1>
              <Counter />
            </>
          }
        />
        <Route
          path="/api"
          element={
            <>
              <h1>Task data explorer</h1>
              <API />
            </>
          }
        />
        <Route
          path="/theme"
          element={
            <>
              <h1>Scoreboard &amp; theme switcher</h1>
              <Theme />
            </>
          }
        />
        <Route path="/otp" element={<OTP />} />
        <Route
          path="*"
          element={
            <>
              <h1>Page not found</h1>
              <p>The page you are looking for does not exist.</p>
            </>
          }
        />
      </Route>
    </Routes>
  );
}
