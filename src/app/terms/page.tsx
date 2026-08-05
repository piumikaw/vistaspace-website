import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VistaSpace terms of service.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="August 5, 2026">
      <p>
        By using the VistaSpace website and joining our waitlist, you agree to
        these terms.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">The service</h2>
      <p>
        VistaSpace is an upcoming AI interior design app. This website provides
        product information and early access registration. Features described
        here may change before launch.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">Acceptable use</h2>
      <p>
        You agree not to misuse the site, attempt unauthorized access, or submit
        false information when registering interest.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Limitation of liability
      </h2>
      <p>
        The site is provided &quot;as is&quot; without warranties of any kind.
        To the fullest extent permitted by law, VistaSpace is not liable for
        damages arising from use of this website.
      </p>
    </LegalPage>
  );
}
