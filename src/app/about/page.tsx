"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Sparkles, Zap } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const beliefs = [
  {
    title: "Design is personal",
    description:
      "Your home should reflect who you are. We give you the tools to explore styles freely, without pressure or judgment.",
    icon: Sparkles,
  },
  {
    title: "Speed matters",
    description:
      "Inspiration strikes fast. VistaSpace turns a room photo into a stunning redesign in seconds, not weeks.",
    icon: Zap,
  },
  {
    title: "Accessible to all",
    description:
      "Great design shouldn't be a luxury. We're committed to keeping VistaSpace affordable and easy for everyone.",
    icon: Heart,
  },
];

const team = [
  {
    initial: "A",
    name: "Aria Chen",
    role: "Co-founder & CEO",
    bio: "Former interior designer turned tech founder. Aria spent 10 years designing spaces before deciding to scale her craft with AI.",
    color: "hsl(130, 38%, 52%)",
  },
  {
    initial: "M",
    name: "Marcus Webb",
    role: "Co-founder & CTO",
    bio: "AI researcher with a passion for computer vision. Marcus built the core design engine that powers every VistaSpace transformation.",
    color: "hsl(160, 38%, 52%)",
  },
  {
    initial: "S",
    name: "Sofia Reyes",
    role: "Head of Design",
    bio: "Product designer who believes the best technology disappears into the experience. Sofia shapes every pixel of VistaSpace.",
    color: "hsl(190, 38%, 52%)",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <FadeIn y={24}>
              <p className="text-xs font-semibold text-primary tracking-wide mb-4">
                Our story
              </p>
            </FadeIn>
            <FadeIn delay={0.08} y={24}>
              <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-none mb-6">
                Design should be for everyone
              </h1>
            </FadeIn>
            <FadeIn delay={0.16} y={24}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                We built VistaSpace because great interior design shouldn&apos;t
                require a big budget or a professional designer. Just a phone, a
                vision, and a little AI magic.
              </p>
            </FadeIn>
          </div>
        </div>
        <FadeIn
          delay={0.2}
          scale={1.04}
          y={0}
          className="mt-16 max-w-7xl mx-auto px-6 lg:px-8"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[16/7] shadow-xl">
            <Image
              src="/images/about/hero.jpg"
              alt="The VistaSpace team at work in a creative studio"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </FadeIn>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <FadeIn y={24}>
                <p className="text-xs font-semibold text-primary tracking-wide mb-3">
                  Our mission
                </p>
              </FadeIn>
              <FadeIn delay={0.08} y={24}>
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                  Making beautiful spaces accessible
                </h2>
              </FadeIn>
            </div>
            <div className="flex flex-col gap-5">
              <FadeIn delay={0.1} y={24}>
                <p className="text-muted-foreground leading-relaxed text-base">
                  VistaSpace was born from a simple frustration: why is it so
                  hard to visualise what your home could look like? Paint
                  swatches, mood boards, and expensive consultations
                  shouldn&apos;t be the only path to a beautiful space.
                </p>
              </FadeIn>
              <FadeIn delay={0.16} y={24}>
                <p className="text-muted-foreground leading-relaxed text-base">
                  We set out to build an AI that understands design — one that
                  can look at any room and instantly show you its potential. No
                  guesswork, no commitment, just inspiration at your fingertips.
                </p>
              </FadeIn>
              <FadeIn delay={0.22} y={24}>
                <p className="text-muted-foreground leading-relaxed text-base">
                  Today, VistaSpace helps people around the world reimagine
                  their homes, one room at a time.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn y={24}>
              <p className="text-xs font-semibold text-primary tracking-wide mb-3">
                What we stand for
              </p>
            </FadeIn>
            <FadeIn delay={0.08} y={24}>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
                Built on three core beliefs
              </h2>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beliefs.map((b, i) => {
              const Icon = b.icon;
              return (
                <FadeIn
                  key={b.title}
                  delay={i * 0.08}
                  className="bg-background rounded-3xl p-8 border border-border shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    {b.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {b.description}
                  </p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn y={24}>
              <p className="text-xs font-semibold text-primary tracking-wide mb-3">
                The team
              </p>
            </FadeIn>
            <FadeIn delay={0.08} y={24}>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
                Designers, engineers, dreamers
              </h2>
            </FadeIn>
            <FadeIn delay={0.14} y={24}>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
                We&apos;re a small team obsessed with the intersection of AI and
                beautiful spaces.
              </p>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeIn
                key={member.name}
                delay={i * 0.08}
                className="flex flex-col items-center text-center p-8 rounded-3xl border border-border bg-card shadow-sm"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold text-white mb-5 shadow-md"
                  style={{ background: member.color }}
                >
                  {member.initial}
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary mt-1 mb-4">
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <FadeIn y={24}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground tracking-tight mb-4">
              Ready to transform your space?
            </h2>
          </FadeIn>
          <FadeIn delay={0.08} y={24}>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Download VistaSpace free and see what your home could look like.
            </p>
          </FadeIn>
          <FadeIn delay={0.14} y={24} className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-foreground rounded-2xl px-6 py-3 font-semibold hover:bg-white/90 transition-colors duration-200 shadow-lg"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              App Store
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-foreground rounded-2xl px-6 py-3 font-semibold hover:bg-white/90 transition-colors duration-200 shadow-lg"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-7.28-2.79-2.79-10.8 9.87zm-1.1-20.4C2.03 3.6 2 3.86 2 4.14v15.72c0 .28.03.54.08.79l11.07-11.07L2.08 3.36zM20.49 10.5l-2.68-1.55-3.12 3.12 3.12 3.12 2.71-1.57c.77-.45.77-1.67-.03-2.12zM4.17.24c-.35-.04-.7.03-1 .2l10.8 9.87 2.79-2.79L4.17.24z" />
              </svg>
              Google Play
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-white/40 text-primary-foreground rounded-2xl px-6 py-3 font-semibold hover:bg-white/10 transition-colors duration-200"
            >
              See it in action
              <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
