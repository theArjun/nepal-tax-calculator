"use client";

import { useEffect, useState } from "react";
import { AnimatedNumber } from "@/components/atoms/animated-number";

interface GaugeProps {
  label: string;
  /** Effective tax rate as a percentage. */
  value: number;
  /** Re-trigger the fill/marker animation when this changes. */
  trigger?: number | string;
}

// Effective-rate gauge: fill and marker move with transforms only; the percent counts up.
export function Gauge({ label, value, trigger }: GaugeProps) {
  const pct = Math.min(value, 100);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(pct)));
    return () => cancelAnimationFrame(id);
  }, [pct, trigger]);

  return (
    <div className="gauge">
      <span className="gauge-label">{label}</span>
      <div className="gauge-track">
        <div className="gauge-fill" style={{ transform: `scaleX(${shown / 100})` }} />
        <div className="gauge-rail" style={{ transform: `translateX(${shown}%)` }}>
          <div className="gauge-marker" />
        </div>
      </div>
      <AnimatedNumber
        className="gauge-percent"
        value={value}
        trigger={trigger}
        durationMs={900}
        format={(n) => `${n.toFixed(2)}%`}
      />
    </div>
  );
}
