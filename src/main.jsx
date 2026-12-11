import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

// Restore the deep link carried by the GitHub Pages 404 redirect.
const redirectUrl = new URL(window.location.href);
const route = redirectUrl.searchParams.get("__pages_route");
if (
  route !== null &&
  redirectUrl.pathname === import.meta.env.BASE_URL &&
  route.startsWith(import.meta.env.BASE_URL) &&
  !route.startsWith("//") &&
  !route.includes("\\")
) {
  const destination = new URL(route, window.location.origin);
  if (
    destination.origin === window.location.origin &&
    destination.pathname.startsWith(import.meta.env.BASE_URL)
  ) {
    window.history.replaceState(
      null,
      "",
      destination.pathname + destination.search + destination.hash,
    );
  } else {
    console.error("Invalid GitHub Pages route redirect.");
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
