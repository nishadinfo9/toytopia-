import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AppRouter from "./Router/AppRouter.jsx";
import AuthContext from "./contex/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContext>
      <AppRouter>
        <App />
      </AppRouter>
    </AuthContext>
  </StrictMode>
);
