import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About VistaSpace — Our Story & Mission",
  description:
    "Learn about VistaSpace — making beautiful interior design accessible with AI.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
