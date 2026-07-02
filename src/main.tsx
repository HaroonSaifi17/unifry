import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="max-w-[1440px] relative mx-auto bg-background px-4 md:px-6 lg:px-8">
      <div className="max-w-[1090px] mx-auto">
        <App />
      </div>
    </div>
  </StrictMode>,
);
