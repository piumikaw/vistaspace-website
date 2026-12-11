import type { Metadata } from "next";
import Link from "next/link";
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
        VistaSpace (&quot;we&quot;) provides the VistaSpace app. This policy
        describes how the app collects, uses, shares, and deletes personal
        information. We do not sell personal information.
      </p>
      <p>
        To delete your account without the app, email{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app?subject=Delete%20my%20VistaSpace%20account">
          support@vistaspace.app
        </a>{" "}
        from the email on the account and ask us to delete it. The{" "}
        <a className="text-primary underline" href="#account-deletion">
          Account deletion
        </a>{" "}
        section explains what we delete and what we keep.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">
        Information we collect and why
      </h2>
      <p>We collect the following, and we use it only for the purpose stated:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <span className="text-foreground font-medium">Account.</span> When
          you create an account, we collect your name and email to identify
          you, sign you in, and reply to support requests.
        </li>
        <li>
          <span className="text-foreground font-medium">Room photos and design prompts.</span> When
          you take or choose a photo and ask for a design, we collect that
          photo and the prompt so we can detect furniture and generate a
          design. Photos are private to your account.
        </li>
        <li>
          <span className="text-foreground font-medium">Generated designs and saved items.</span> We
          store the designs we create, and the products you save, so we can
          show them to you again.
        </li>
        <li>
          <span className="text-foreground font-medium">Settings.</span> We
          store the preferences you set in the app, including notification and
          analytics choices, so the app can follow them.
        </li>
        <li>
          <span className="text-foreground font-medium">Subscription status.</span> Apple
          or Google, through RevenueCat, send us an identifier and whether
          Premium is active, so we can unlock the plan you bought. We do not
          receive your full payment card number.
        </li>
        <li>
          <span className="text-foreground font-medium">Notifications.</span> If
          you allow alerts, Apple or Google deliver them with a device token.
          We use that token only for the alerts you turned on, such as
          generation-complete. Marketing messages stay off until you opt in.
        </li>
        <li>
          <span className="text-foreground font-medium">Usage analytics.</span> If
          you leave analytics on, we collect product interactions, such as
          which features you use and whether a design finished, to improve
          VistaSpace. We do not use this to track you across other companies&apos;
          apps or websites. You can turn analytics off in Settings. That
          on/off choice is stored with your account.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-foreground pt-4">
        Who we share it with
      </h2>
      <p>
        We share personal information only with the providers below, and only
        so they can perform the service described. Each of them must protect
        it to the same standard this policy describes.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <span className="text-foreground font-medium">fal.ai and Black Forest Labs (United States).</span> When
          you ask us to generate a design, we send that room photo and the
          design prompt so they can detect furniture and create the design.
          We do not send your email or name. They process the image to return
          the result. We do not allow them to use your photos for advertising.
        </li>
        <li>
          <span className="text-foreground font-medium">RevenueCat.</span> Receives
          the identifier and subscription status needed to match a purchase to
          your account. RevenueCat does not receive your room photos or design
          prompts.
        </li>
        <li>
          <span className="text-foreground font-medium">Apple and Google.</span> Process
          the subscription payment, keep the purchase record, and, if you
          allow notifications, deliver alerts with a device token.
        </li>
        <li>
          <span className="text-foreground font-medium">Affiliate networks, including Sovrn.</span> If
          you open a product link, the affiliate network receives the fact
          that you followed that link, so a commission can be attributed if
          you buy. The link opens in your browser. We do not send your room
          photos, email, or name with it.
        </li>
      </ul>
      <p>
        Account data and photos are stored in Australia. Access is limited to
        operating VistaSpace, securing it, and answering a support request
        you make.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">
        Cross-border data processing
      </h2>
      <p>
        Your data at rest stays in Australia. Room photos and design prompts
        are processed in the United States by fal.ai and Black Forest Labs,
        as described above. If you are in Australia, we take reasonable steps
        so those providers handle that information consistently with the
        Australian Privacy Principles (APP 8). This notice is how we tell you
        about that overseas disclosure (APP 1 and APP 5).
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">Security</h2>
      <p>
        We send personal information over encrypted connections. Room photos
        and designs are stored so they are available only to your account. We
        limit access to the systems that hold them to what is needed to run
        and protect the app.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">Affiliate links</h2>
      <p>
        Some product links are affiliate links. If you buy through them we may
        earn a commission, at no extra cost to you. Those purchases are with
        the retailer, not with Apple or Google, and they are not billed as an
        in-app purchase.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">Communications</h2>
      <p>
        Notification and marketing messages are off until you opt in, except
        generation-complete alerts, which follow the toggle in Settings. You
        can turn either one off in Settings. You can also turn off usage
        analytics there.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">Children</h2>
      <p>
        VistaSpace is not for children under 13. We do not knowingly collect
        personal information from a child under 13. If you believe a child has
        given us personal information, email{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app">
          support@vistaspace.app
        </a>{" "}
        and we will delete it.
      </p>

      <h2
        id="account-deletion"
        className="text-xl font-bold text-foreground pt-4 scroll-mt-28"
      >
        Account deletion and retention
      </h2>
      <p>
        You can delete your account in the app from Account. If you no longer
        have the app, email{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app?subject=Delete%20my%20VistaSpace%20account">
          support@vistaspace.app
        </a>{" "}
        from the email on the account with the subject &quot;Delete my
        VistaSpace account&quot;.
      </p>
      <p>When we delete the account, we delete:</p>
      <ul className="list-disc pl-5 space-y-1">
        <li>Your account, name, and email</li>
        <li>Room photos, design prompts, and generated designs</li>
        <li>Saved items and in-app preferences, including the analytics choice</li>
        <li>Usage analytics tied to the account</li>
      </ul>
      <p>We keep only the following:</p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Apple, Google, and RevenueCat keep subscription and purchase records
          so the current billing period can finish and the stores can prevent
          fraud. Deleting your VistaSpace account does not cancel an App Store
          or Google Play subscription. Cancel it in your store account
          settings. Those providers keep the purchase record under their own
          policies.
        </li>
        <li>
          Backup copies and security logs that still contain your information
          are deleted within 30 days.
        </li>
      </ul>
      <p>
        While your account is open, we keep the information above for as long
        as you use VistaSpace, and then until you delete the account or email
        us to delete it.
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">
        Access, correction, and complaints
      </h2>
      <p>
        Email{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app">
          support@vistaspace.app
        </a>{" "}
        to access or correct your name, email, or other personal information,
        or to complain about this policy. We will reply and tell you the
        outcome. If you are in Australia and you are not satisfied with our
        response, you can contact the Office of the Australian Information
        Commissioner (OAIC).
      </p>

      <h2 className="text-xl font-bold text-foreground pt-4">Contact</h2>
      <p>
        VistaSpace is the operator of this app. Questions about this policy,
        or a deletion request, go to{" "}
        <a className="text-primary underline" href="mailto:support@vistaspace.app">
          support@vistaspace.app
        </a>
        .
      </p>
      <p>
        The terms that govern use of the app are at{" "}
        <Link className="text-primary underline" href="/terms">
          vistaspace.app/terms
        </Link>
        .
      </p>
    </LegalPage>
  );
}
