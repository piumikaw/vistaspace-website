import Link from "next/link";

type LegalPageProps = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <section className="pt-28 pb-24 bg-background">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <p className="text-xs font-semibold text-primary tracking-wide mb-3">
          Legal
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: {updated}
        </p>
        <div className="prose prose-neutral max-w-none space-y-4 text-muted-foreground leading-relaxed">
          {children}
        </div>
        <Link
          href="/"
          className="inline-flex mt-12 text-sm font-semibold text-primary hover:text-primary/80"
        >
          ← Back home
        </Link>
      </div>
    </section>
  );
}
