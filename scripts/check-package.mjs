import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../packages/react/dist/index.js";
import { CATALOG_ENTRIES, ELEMENT_SECTIONS } from "../packages/examples/dist/index.js";
if (!renderToStaticMarkup(createElement(Button, {}, "Ready")).includes("Ready") || !existsSync("packages/react/dist/styles.css") || CATALOG_ENTRIES.length !== 80 || ELEMENT_SECTIONS.length !== 11) throw new Error("Package smoke check failed");
console.log("Built packages render and load without website services.");
