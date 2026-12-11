import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VistaSpace app privacy policy.",
  robots: "noindex, nofollow",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 11, 2026">
      <p>
        We store your email, name, room photos, generated designs, and the
        preferences you set in the VistaSpace app. Room photos are private to
        your account.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Cross-border data processing
      </h2>
      <p>
        Your data at rest stays in Australia. Room photos and generated images
        are transiently processed by US-hosted AI providers (fal.ai and Black
        Forest Labs) to detect furniture and create designs. Only the image and
        the design prompt leave Australia. Your account email and name are not
        sent to those AI providers. If you are in Australia, this overseas
        processing is disclosed under Australian Privacy Principle 8 (APP 8).
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Affiliate links
      </h2>
      <p>
        Some product links are affiliate links. If you buy through them we may
        earn a commission, at no extra cost to you. Affiliate links open in
        your browser.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Communications
      </h2>
      <p>
        Notification and marketing messages are off until you opt in, except
        generation-complete alerts which follow the toggle in Settings. You can
        turn off anonymous usage analytics in Settings. That preference is
        stored with your account.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">
        Account deletion
      </h2>
      <p>
        Deleting your account removes your personal information and photos from
        our database and storage. An App Store or Google Play subscription is
        not cancelled by deletion.
      </p>
      <h2 className="text-xl font-bold text-foreground pt-4">Contact</h2>
      <p>
        Questions about this policy? Reach out at{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app">
          support@vistaspace.app
        </a>
        .
      </p>
    </LegalPage>
  );
}
