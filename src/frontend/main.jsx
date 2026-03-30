/**
 * File: main.jsx
 * Purpose: React application entry point. Mounts the root component.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/index.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
