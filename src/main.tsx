import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "@fontsource-variable/outfit";
import "@fontsource-variable/cairo";
import "./index.css";
import App from "./App.tsx";
import { LanguageProvider } from "./context/LanguageProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
