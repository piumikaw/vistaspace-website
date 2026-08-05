"use client";

import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { FadeIn } from "@/components/FadeIn";

export function BeforeAfter() {
  return (
    <section className="relative py-0 overflow-hidden">
      <BeforeAfterSlider />
      <div className="absolute inset-0 flex items-end justify-center pb-12 pointer-events-none">
        <FadeIn y={20} className="text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-2xl tracking-tight">
            See the difference in seconds.
          </h2>
          <p className="text-white/80 mt-2 text-sm md:text-base font-medium drop-shadow-lg">
            Real rooms. Real transformations. Powered by AI.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
