import React from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter-tight";
import "./index.css";
import "./motion.css";
import App from "./App";
import { loadMark } from "./mark";
import { splash, wait } from "./motion";

const page = document.documentElement;
const container = document.getElementById("root");

const show = () => {
  delete page.dataset.opening;
  flushSync(() =>
    createRoot(container).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
  );
};

if ("opening" in page.dataset) {
  // Once the logo has come together and the first pictures are here, open the
  // page from the logo's ring. Never hold a visitor longer than two seconds.
  const ready = Promise.all([
    ...container.getAnimations({ subtree: true }).map((move) => move.finished),
    document.fonts.load('16px "Inter Tight Variable"', "OhoTech"),
    loadMark(page.dataset.scheme),
  ]);

  Promise.race([ready, wait(2000)])
    .catch(() => {})
    .then(() => splash(container.querySelector(".opening"), show));
} else {
  show();
}
