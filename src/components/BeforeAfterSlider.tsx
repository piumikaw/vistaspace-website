"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[1301/1209] overflow-hidden select-none cursor-col-resize bg-muted"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Image
        src="/images/home/after-room.png"
        alt="Room after VistaSpace AI redesign"
        fill
        className="object-cover object-center pointer-events-none"
        sizes="100vw"
        draggable={false}
        priority
      />
      <div className="absolute top-6 right-6 bg-primary text-primary-foreground rounded-full px-4 py-1.5 text-xs font-bold pointer-events-none z-10">
        After
      </div>

      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src="/images/home/before-room.png"
          alt="Room before VistaSpace redesign"
          fill
          className="object-cover object-center"
          sizes="100vw"
          draggable={false}
        />
      </div>
      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-bold text-foreground pointer-events-none z-10">
        Before
      </div>

      <div
        className="absolute inset-y-0 w-0.5 bg-white z-20 pointer-events-none"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      />
      <div
        className="absolute top-1/2 z-30 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white shadow-2xl flex items-center justify-center cursor-col-resize"
        style={{ left: `${position}%` }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M7 4L3 10L7 16"
            stroke="#7A9E7E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 4L17 10L13 16"
            stroke="#7A9E7E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
