import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist/index.css";
import "./novix.css";
import Page from "./app/page";

createRoot(document.getElementById("root")!).render(<Page />);
