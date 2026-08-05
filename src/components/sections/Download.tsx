"use client";

import Image from "next/image";
import { Smartphone } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";

export function Download() {
  return (
    <section id="download" className="py-24 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight tracking-tight">
                Coming soon to iOS & Android
              </h2>
            </FadeIn>
            <FadeIn delay={0.08}>
              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md">
                VistaSpace will be available in the App Store and Google Play
                soon. Register your interest and be the first to know when we
                launch.
              </p>
            </FadeIn>
            <FadeIn delay={0.16} className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-sm text-primary-foreground/70">
                <Smartphone size={16} aria-hidden="true" />
                Coming soon
              </div>
              <EarlyAccessForm variant="dark" source="download" />
            </FadeIn>
          </div>

          <FadeIn
            delay={0.12}
            x={40}
            y={0}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-[240px] md:w-[280px] rotate-3">
              <div
                className="relative rounded-[36px] overflow-hidden shadow-2xl border-[6px] border-white/20"
                style={{ aspectRatio: "9 / 19.5" }}
              >
                <Image
                  src="/images/home/after-room.png"
                  alt="VistaSpace app showing a transformed room"
                  fill
                  className="object-cover"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
