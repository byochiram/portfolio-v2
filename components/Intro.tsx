"use client";

import { useEffect, useState } from "react";

// Her own language first, then two spoken around Batam, and the page's language last.
const greetings = ["HALO.", "你好.", "こんにちは.", "HELLO."];

/**
 * Four quick greetings before the page (about 1.5 seconds), once per browser session. The
 * curtain is in the server HTML, so it covers the page from the first paint;
 * the inline script in the layout marks a returning visit (or a shared case
 * link) as done before paint, and CSS then leaves the curtain out.
 */
export default function Intro() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-done")) {
      setGone(true);
      return;
    }

    // Locking the scroll hides the scrollbar and widens the page; padding of
    // the same width keeps everything where it is, so nothing jumps when the
    // curtain lifts and the scrollbar comes back.
    const lock = () => {
      const bar = window.innerWidth - root.clientWidth;
      document.body.style.overflow = "hidden";
      if (bar > 0) {
        document.body.style.paddingRight = `${bar}px`;
        root.style.setProperty("--scrollbar-room", `${bar}px`);
      }
    };
    const unlock = () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      root.style.removeProperty("--scrollbar-room");
    };
    const lift = () => setLeaving(true);
    const finish = () => {
      root.classList.add("intro-done");
      unlock();
      try {
        sessionStorage.setItem("rr-intro-seen", "1");
      } catch {}
      setGone(true);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lift();
      finish();
      return;
    }

    lock();
    let timer = 0;
    const show = (word: number) => {
      if (word < greetings.length - 1) {
        timer = window.setTimeout(() => {
          setIndex(word + 1);
          show(word + 1);
        }, 220);
      } else {
        timer = window.setTimeout(() => {
          lift();
          timer = window.setTimeout(finish, 620);
        }, 380);
      }
    };
    show(0);

    return () => {
      window.clearTimeout(timer);
      unlock();
    };
  }, []);

  if (gone) return null;

  return (
    <div className={leaving ? "intro intro--leaving" : "intro"} aria-hidden="true">
      <span className="intro__orb intro__orb--one" />
      <span className="intro__orb intro__orb--two" />
      <p key={index} className="intro__word">{greetings[index]}</p>
      <span className="intro__counter">{String(index + 1).padStart(2, "0")} / {String(greetings.length).padStart(2, "0")}</span>
    </div>
  );
}
