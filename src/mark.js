import darkBack from "./assets/mark-dark-bracket-back.webp";
import darkRing from "./assets/mark-dark-ring.webp";
import darkFront from "./assets/mark-dark-bracket-front.webp";
import lightBack from "./assets/mark-light-bracket-back.webp";
import lightRing from "./assets/mark-light-ring.webp";
import lightFront from "./assets/mark-light-bracket-front.webp";

// The metal OhoTech logo in three layers, so its pieces can move on their own.
export const mark = [
  { part: "back", dark: darkBack, light: lightBack },
  { part: "ring", dark: darkRing, light: lightRing },
  { part: "front", dark: darkFront, light: lightFront },
];

// Downloads one colour's layers ahead of time, so they are there when shown.
export const loadMark = (scheme) =>
  Promise.all(
    mark.map((layer) => {
      const image = new Image();
      image.src = layer[scheme];
      return image.decode();
    })
  ).catch(() => {});
