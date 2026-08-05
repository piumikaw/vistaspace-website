"use client";

import Image from "next/image";
import { Clock, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F5F0E8 0%, #FAFAF8 55%, #EEF4EF 100%)",
      }}
    >
      <div
        className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #7A9E7E 0%, transparent 70%)",
          transform: "translate(30%, -20%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #7A9E7E 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-6">
            <FadeIn>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 rounded-full px-4 py-1.5">
                <Sparkles size={12} />
                AI-powered interior design
              </span>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1 className="text-5xl md:text-6xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight text-foreground">
                Your home, beautifully redesigned
              </h1>
            </FadeIn>

            <FadeIn delay={0.16}>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Snap a photo of any room and watch VistaSpace transform it into
                your dream space — in seconds. No designer needed.
              </p>
            </FadeIn>

            <FadeIn delay={0.24} className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={16} aria-hidden="true" />
                Coming soon to iOS & Android
              </div>
              <EarlyAccessForm source="hero" />
            </FadeIn>
          </div>

          <FadeIn
            delay={0.2}
            y={40}
            scale={0.95}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] md:w-[320px]">
              <div
                className="relative rounded-[40px] overflow-hidden shadow-2xl border-[6px] border-foreground/10 bg-white"
                style={{ aspectRatio: "9 / 19.5" }}
              >
                <Image
                  src="/images/home/hero-room.jpg"
                  alt="VistaSpace app showing a beautifully designed living room"
                  fill
                  className="object-cover"
                  priority
                  sizes="320px"
                />
                <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                  <div className="flex items-center justify-between">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] font-semibold text-foreground">
                      VistaSpace
                    </div>
                    <div className="bg-primary text-primary-foreground rounded-full px-2 py-1 text-[9px] font-bold">
                      AI
                    </div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-3">
                    <p className="text-[10px] font-semibold text-foreground">
                      Modern Scandinavian
                    </p>
                    <p className="text-[9px] text-muted-foreground mt-0.5">
                      Transformation complete ✓
                    </p>
                    <div className="mt-2 flex gap-1.5">
                      {["#E8DDD0", "#7A9E7E", "#1C1C1A", "#F5F0E8"].map(
                        (c) => (
                          <div
                            key={c}
                            className="w-4 h-4 rounded-full border border-border"
                            style={{ background: c }}
                          />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
