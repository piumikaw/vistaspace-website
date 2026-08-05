import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "VistaSpace cookie policy.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="August 5, 2026">
      <p>
        This site may use cookies and similar technologies to remember
        preferences and understand how visitors use VistaSpace.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        What are cookies?
      </h2>
      <p>
        Cookies are small text files stored on your device. They help websites
        work reliably and provide information to owners.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        How we use cookies
      </h2>
      <p>
        We may use essential cookies required for the site to function, and
        optional analytics cookies to measure traffic and improve content.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">Your choices</h2>
      <p>
        You can control cookies through your browser settings. Blocking some
        cookies may affect site functionality.
      </p>
    </LegalPage>
  );
}
