"use client";

import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";

const steps = [
  {
    n: "01",
    title: "Snap your room",
    description:
      "Take a photo of any room with your phone. VistaSpace reads the space, dimensions, and lighting automatically.",
    image: "/images/home/how-it-works-1.jpg",
  },
  {
    n: "02",
    title: "Choose your style",
    description:
      "Browse curated design styles from Scandinavian minimal to warm Japandi. Pick what speaks to you.",
    image: "/images/home/how-it-works-2.jpg",
  },
  {
    n: "03",
    title: "See the magic",
    description:
      "Watch your room transform in real time. Tweak colours, furniture, and layouts until it feels just right.",
    image: "/images/home/how-it-works-3.jpg",
  },
  {
    n: "04",
    title: "Swap individual pieces",
    description:
      "Tap a sofa, a rug, or a lamp and replace just that piece. Change one thing, or redo the whole room.",
    // Unsplash License, photo-1555041469-a586c61ea9bc. Free to use, including commercially.
    image: "/images/home/how-it-works-swap.jpg",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="text-xs font-semibold text-primary tracking-wide mb-3">
              How it works
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Four steps to your dream room
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-16 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-px bg-border" />
          {steps.map((step, i) => (
            <FadeIn
              key={step.n}
              delay={i * 0.08}
              className="flex flex-col items-center text-center gap-5"
            >
              <div className="relative z-10 w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-bold text-sm">
                  {step.n}
                </span>
              </div>
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
