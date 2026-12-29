const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Shows a change as a splash: an orange wave spreads out from an element and the
// new page opens right behind it. Browsers that can't do this, and people who
// prefer less motion, simply see the change.
export const splash = (source, update) => {
  if (calm.matches || !document.startViewTransition) {
    update();
    return;
  }

  const page = document.documentElement;
  const name = (element, value) =>
    element.style.setProperty("view-transition-name", value);

  name(page, "before");
  name(source, "source");

  document
    .startViewTransition(() => {
      name(source, "none");
      name(page, "after");
      return Promise.race([update(), wait(600)]);
    })
    .ready.then(() => {
      // Ask the browser where it drew everything: on a phone its picture of the
      // page also covers the area behind the address bar.
      const box = (layer) =>
        getComputedStyle(page, `::view-transition-group(${layer})`);
      const from = box("source");
      const whole = box("after");
      const corner = new DOMMatrix(from.transform);
      const x = corner.e + parseFloat(from.width) / 2;
      const y = corner.f + parseFloat(from.height) / 2;
      const reach = Math.hypot(
        Math.max(x, parseFloat(whole.width) - x),
        Math.max(y, parseFloat(whole.height) - y)
      );

      const spread = (layer, delay) =>
        page.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${reach}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 800,
            delay,
            easing: "cubic-bezier(0.55, 0, 0.15, 1)",
            fill: "both",
            pseudoElement: `::view-transition-${layer}(after)`,
          }
        );
      spread("group", 0); // the orange wave
      spread("new", 90); // the new page
    })
    .catch(() => {
      // Skipped, for example in a hidden tab. The change itself still happened.
    });
};

// Buttons fill with colour from the spot the pointer touched (see .splash).
const markPointer = (event) => {
  const target = event.target.closest?.(".splash");
  if (!target) return;
  const box = target.getBoundingClientRect();
  target.style.setProperty("--x", `${event.clientX - box.left}px`);
  target.style.setProperty("--y", `${event.clientY - box.top}px`);
};

export const startMotion = () => {
  const pointerEvents = ["pointerover", "pointerout", "pointerdown"];
  pointerEvents.forEach((type) =>
    document.addEventListener(type, markPointer, { passive: true })
  );

  // Blocks come in as they are scrolled into view, once each. Pictures wait
  // until they are ready to be drawn, so they never pop in halfway.
  const blocks = [...document.querySelectorAll("[data-reveal]")];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const picture = target.querySelector("img");
        Promise.race([picture?.decode(), wait(1500)])
          .catch(() => {})
          .then(() => {
            target.dataset.in = "";
          });

        // Whatever was skipped on the way down is in place for the way back up.
        blocks
          .filter((block) => block.getBoundingClientRect().bottom < 0)
          .forEach((block) => {
            block.dataset.in = "";
          });
      }),
    { rootMargin: "0px 0px -10% 0px" }
  );
  blocks.forEach((block) => observer.observe(block));

  // Gliding scroll for a mouse wheel. Touch screens already scroll smoothly.
  let lenis;
  let stopped = false;
  if (!calm.matches && window.matchMedia("(pointer: fine)").matches) {
    import("lenis")
      .then(({ default: Lenis }) => {
        if (stopped) return;
        lenis = new Lenis({
          autoRaf: true,
          lerp: 0.12,
          allowNestedScroll: true, // a long message in the form scrolls by itself
          anchors: {
            duration: 1.1,
            easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
          },
        });
      })
      .catch(() => {});
  }

  return () => {
    stopped = true;
    lenis?.destroy();
    observer.disconnect();
    pointerEvents.forEach((type) =>
      document.removeEventListener(type, markPointer)
    );
  };
};
