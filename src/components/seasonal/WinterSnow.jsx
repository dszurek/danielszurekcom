import React, { useMemo } from "react";
import "./WinterSnow.css";

/*
 * Seasonal winter touch: a light, slow snowfall drawn behind the content.
 * Shows only December through February and never when the visitor prefers
 * reduced motion. To retire it, delete this folder and its line in App.jsx.
 */
const FLAKE_COUNT = 28;

const isWinter = (date = new Date()) => {
  const month = date.getMonth(); // 0 = January
  return month === 11 || month <= 1;
};

// Deterministic pseudo-random so the layout is stable between renders
const seeded = (i, salt) => {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
};

const WinterSnow = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKE_COUNT }, (_, i) => ({
        left: `${(seeded(i, 1) * 100).toFixed(2)}%`,
        size: `${(2 + seeded(i, 2) * 3).toFixed(1)}px`,
        duration: `${(14 + seeded(i, 3) * 16).toFixed(1)}s`,
        delay: `${(-seeded(i, 4) * 30).toFixed(1)}s`,
        drift: `${(-30 + seeded(i, 5) * 60).toFixed(0)}px`,
        opacity: (0.25 + seeded(i, 6) * 0.35).toFixed(2),
      })),
    []
  );

  if (!isWinter()) return null;

  return (
    <div className="winter-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="winter-flake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: f.duration,
            animationDelay: f.delay,
            "--drift": f.drift,
          }}
        />
      ))}
    </div>
  );
};

export default WinterSnow;
