import "@xyflow/react/dist/style.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import { ThemeProvider } from "./components/theme/provider.tsx";

import "./index.css";
import { currentYear, loadYear } from "./years";

document.title = `${currentYear} Homelab | Hilmo`;

void loadYear().then((year) => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ThemeProvider>
        <App year={year} />
      </ThemeProvider>
    </StrictMode>,
  );
});
