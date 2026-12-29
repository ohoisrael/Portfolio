import React, { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { loadMark } from "../../mark";
import { splash } from "../../motion";
import Icon from "../Icon";

const KEY = "ohotech-scheme";

const saveChoice = (choice) => {
  try {
    if (choice) localStorage.setItem(KEY, choice);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: the choice still holds until the page is closed.
  }
};

// The automatic rule (10am to 4pm) and the saved choice are read in index.html,
// so the right colours show before this loads.
const ThemeSwitch = () => {
  const [auto, setAuto] = useState(window.autoScheme);
  const [choice, setChoice] = useState(window.savedScheme);
  const scheme = choice || auto;

  useEffect(() => {
    window.applyScheme(scheme);
  }, [scheme]);

  // Check the clock again when someone returns to a tab they left open.
  useEffect(() => {
    const recheck = () => {
      if (document.visibilityState === "visible") setAuto(window.autoScheme());
    };
    document.addEventListener("visibilitychange", recheck);
    return () => document.removeEventListener("visibilitychange", recheck);
  }, []);

  const next = scheme === "light" ? "dark" : "light";

  const handleClick = (event) => {
    const now = window.autoScheme();
    // Picking what the clock would show anyway puts the page back on automatic.
    const newChoice = next === now ? null : next;
    saveChoice(newChoice);

    // The new colours spread out from this button.
    splash(event.currentTarget, () => {
      flushSync(() => {
        setAuto(now);
        setChoice(newChoice);
      });
      window.applyScheme(next);
      return loadMark(next);
    });
  };

  const label = `Switch to ${next} colours`;

  return (
    <button
      type="button"
      className="theme-switch splash"
      onClick={handleClick}
      onPointerEnter={() => loadMark(next)}
      aria-label={label}
      title={label}
    >
      <Icon key={next} name={next === "light" ? "sun" : "moon"} />
    </button>
  );
};

export default ThemeSwitch;
