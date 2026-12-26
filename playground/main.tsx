import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@novix-ui/react";
import { Playground } from "./Playground";
import libraryCss from "./library.css?inline";
import "./shell.css";

const styles = document.createElement("style");
styles.id = "pg-library";
styles.textContent = libraryCss;
document.head.append(styles);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider storageKey="novix-playground-theme" defaultTheme="light">
    <Playground />
  </ThemeProvider>,
);
