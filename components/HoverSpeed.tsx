"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

const RAMP_MS = 500;

// Speeds up the CSS animations inside it while the mouse is over it. The playback rate is eased rather than the
// duration changed, so nothing jumps. With reduced motion there are no animations to speed up.
export default function HoverSpeed({ children, className, rate = 5 }: { children: ReactNode; className?: string; rate?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const speed = useRef(1);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function rampTo(target: number) {
    cancelAnimationFrame(frame.current);
    const from = speed.current;
    const start = performance.now();
    const animations = box.current?.getAnimations({ subtree: true }) ?? [];
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / RAMP_MS));
      speed.current = from + (target - from) * t;
      animations.forEach((animation) => { animation.playbackRate = speed.current; });
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  return (
    <div
      ref={box}
      aria-hidden="true"
      className={className}
      onPointerEnter={(e: PointerEvent) => e.pointerType === "mouse" && rampTo(rate)}
      onPointerLeave={(e: PointerEvent) => e.pointerType === "mouse" && rampTo(1)}
    >
      {children}
    </div>
  );
}
