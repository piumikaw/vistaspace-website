import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VistaSpace privacy policy.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="August 5, 2026">
      <p>
        VistaSpace (&quot;we&quot;, &quot;us&quot;) respects your privacy. This
        policy explains what information we collect when you use our website and
        waitlist, and how we use it.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Information we collect
      </h2>
      <p>
        When you join the early access waitlist, we collect the email address
        you provide. We may also collect basic analytics about how you use this
        site (pages visited, device type) to improve the experience.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        How we use information
      </h2>
      <p>
        We use your email to notify you about the VistaSpace launch and related
        product updates. We do not sell your personal information.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">Contact</h2>
      <p>
        Questions about this policy? Reach out at{" "}
        <a className="text-primary underline" href="mailto:hello@vistaspace.app">
          hello@vistaspace.app
        </a>
        .
      </p>
    </LegalPage>
  );
}
