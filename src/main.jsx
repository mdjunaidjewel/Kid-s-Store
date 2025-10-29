// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client"; // ✅ এই লাইনটাই মূল জিনিস
import App from "./App";
import AuthProvider from "./Components/AuthContext/AuthProvider";
import "./index.css"; // Tailwind বা CSS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
