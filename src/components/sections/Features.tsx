"use client";

import Image from "next/image";
import { Palette, ShoppingBag, Sparkles, Zap } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const features = [
  {
    title: "AI Style Matching",
    description: "Our AI learns your taste and suggests designs tailored to you.",
    image: "/images/home/feature-ai-style.jpg",
    icon: Sparkles,
    span: "lg:col-span-2",
  },
  {
    title: "Instant Room Makeover",
    description: "See your room transformed in under 10 seconds.",
    image: "/images/home/feature-makeover.jpg",
    icon: Zap,
    span: "lg:col-span-1",
  },
  {
    title: "Multiple Design Styles",
    description:
      "From minimal to maximalist — explore a wide range of aesthetics to find your perfect style.",
    image: "/images/home/feature-styles.jpg",
    icon: Palette,
    span: "lg:col-span-1",
  },
  {
    title: "Shop the Look",
    description: "Buy the exact furniture and decor from your AI design.",
    image: "/images/home/feature-shop.jpg",
    icon: ShoppingBag,
    span: "lg:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <FadeIn>
            <p className="text-xs font-semibold text-primary tracking-wide mb-3">
              Features
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight max-w-xl">
              Everything you need to design beautifully
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[280px]">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <FadeIn
                key={feature.title}
                delay={i * 0.06}
                y={24}
                className={`relative rounded-3xl overflow-hidden cursor-default group shadow-sm hover:shadow-xl transition-shadow duration-300 ${feature.span}`}
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm mb-3">
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
