"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Decorative only: keep react-confetti out of the initial bundle and load it after hydration.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONFETTI_STYLE = { position: "fixed", inset: 0, pointerEvents: "none" };

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    // Reduced motion: never measure, so `size` stays null and nothing renders.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [done]);

  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={CONFETTI_STYLE}
    />
  );
}
